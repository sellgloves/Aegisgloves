import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { handoffRequirements, workflowFor, workflowRevision, shouldHandoff, missingInput, isCompanyUrl, hasListedContact } from './public/workflows.js';
import { adjacentMonth, assessmentFor, assessmentMonth, assessmentResult, hrDayStart, isValidActual } from './public/assessment.js';
import { languages } from './public/locale.js';
import { draftWithGrok, draftWithGrokBuild } from './grok-review.mjs';
import { beijingDay, countCrmResult, missingPhaseRoles, phaseChannels, phaseHasBusinessSamples, phaseTaskCards, syncPhaseOne } from './phase-one.mjs';
import { scripts, templates } from './public/sales-content.js';
import { analyticsConfigured, analyticsPeriods, fetchSiteAnalytics, googleAnalyticsToken } from './site-analytics.mjs';
import { bingConfigured, bingSearchRows, summarizeBing } from './bing-analytics.mjs';
import { grokPlans, leadChannels } from './public/workflows.js';
import { aggregateGrokWork } from './grok-assignments.mjs';
import { canExecuteRole, executeRole } from './role-executors.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const publicDemo = process.argv.includes('--public-demo');
const dbFile = publicDemo ? ':memory:' : process.env.OFFICE_DB || resolve(root, 'data/office.sqlite');
if (dbFile !== ':memory:') await mkdir(dirname(resolve(dbFile)), { recursive: true });
const db = new DatabaseSync(dbFile);
const grokModel=process.env.XAI_MODEL?.trim() || 'grok-4.7';
const localGrokBinary=process.platform==='win32' && process.env.USERPROFILE && process.env.OFFICE_GROK_BUILD!=='0'
  ? resolve(process.env.USERPROFILE,'.grok','bin','grok.exe') : null;
const activeDrafts=new Set();
let cachedGrokKey;
let cachedCredentialVersion;

function readGrokKey(){
  const environment=process.env.XAI_API_KEY?.trim();
  if(environment) return environment;
  if(process.platform!=='win32' || !process.env.LOCALAPPDATA) return undefined;
  const file=resolve(process.env.LOCALAPPDATA,'TRADE-HQ','grok-key.xml');
  const version=statSync(file,{throwIfNoEntry:false})?.mtimeMs;
  if(version===undefined) {
    cachedGrokKey=undefined;
    cachedCredentialVersion=undefined;
    return undefined;
  }
  if(version===cachedCredentialVersion) return cachedGrokKey;
  cachedCredentialVersion=version;
  cachedGrokKey=undefined;
  try {
    cachedGrokKey=execFileSync('pwsh',[
      '-NoProfile','-NonInteractive','-File',resolve(root,'configure-grok.ps1'),'-ForServer',
    ],{encoding:'utf8',windowsHide:true,timeout:6000,stdio:['ignore','pipe','pipe']}).trim();
  } catch {
    console.warn('Grok: could not read the Windows-protected credential.');
  }
  return cachedGrokKey;
}
function grokConnection(){
  const key=readGrokKey();
  if(key) return {type:'api',key};
  if(localGrokBinary && existsSync(localGrokBinary)) return {type:'build',binary:localGrokBinary};
  return null;
}
db.exec(`
  PRAGMA journal_mode=WAL;
  PRAGMA foreign_keys=ON;
  CREATE TABLE IF NOT EXISTS office (id INTEGER PRIMARY KEY CHECK(id=1), body TEXT NOT NULL);
`);

const people = [
  ['hr','小禾','AI HR','经营管理','🙋🏻‍♀️','配置岗位与派单规则，维护培训和绩效证据。'],
  ['lead','Alex','外贸总监','经营管理','👨🏻‍💼','制定目标市场、客户画像和渠道目标，组织派单与岗位交接，复核漏斗、质量、预算和异常，向 CEO 汇报结果。'],
  ['intel','小北','市场情报员','经营管理','👩🏻‍💻','整理竞品动态、行业趋势、渠道和展会情报。'],
  ['finance','安然','财务数据员','经营管理','👩🏻‍💼','归集费用和经营数据，复核预算及成本。'],
  ['customs','阿关','获客专员','企业研究','👨🏻‍💻','从七个渠道获取目标企业，核实来源并跨渠道去重。'],
  ['research','林语','企业背调员','企业研究','👩🏻‍🔬','核验企业官网、产品与渠道，记录 OEM 匹配证据。'],
  ['contacts','小柯','采购联系人专员','企业研究','👩🏼‍💼','核验有关的商务岗位、联系方式及授权来源。'],
  ['engineer','Code','技术工程师','经营管理','🧑🏻‍💻','负责开发、接口验证、故障处理和审核后的部署。'],
  ['sales','Morgan','外贸业务员','销售与跟单','👨🏼‍💼','负责客户开发、开发信和业务邮件、社媒询盘及已授权 WhatsApp 跟进，使用 Figma 维护英文产品目录并按询盘选发，将高意向客户交给跟单员。'],
  ['follow','小满','跟单员','销售与跟单','👩🏻‍💼','跟进目录、样品、报价和 CRM 待办。'],
  ['design','小影','广告设计师','品牌营销','👩🏼‍🎨','制作并核验产品与工厂宣传素材。'],
  ['social','Mia','社媒运营员','品牌营销','👩🏻‍💻','负责内容排期、授权渠道和效果复盘，使用 HyperFrames 制作产品短视频和平台素材。'],
  ['site-seo','小拓','独立站优化师','品牌营销','🧑🏻‍💻','负责 sellgloves.com 的 SEO 与 GEO。检查抓取和索引，优化采购页与资质证据，复核搜索表现及合格询盘，向外贸总监交付改版清单和验证结果。'],
  ['mobile','小鹿','手机营销发布员','品牌营销','🙋🏼‍♀️','核对设备、账号和素材版本，记录发布回执。'],
  ['expansion','Riley','分公司筹建负责人','经营管理','👩🏻‍💼','编制筹建方案和预算，在 CEO 授权范围内配置资源。'],
];
const now = () => new Date().toISOString();
const nextDay = () => new Date(Date.now() + 86400000).toISOString();
function headquartersRoster() {
  return people.map(([id,name,role,room,face,duty])=>({
    id,name,role,room,face,duty,org:'hq',budget:0,heartbeat:id==='mobile'?'2026-01-01T00:00:00Z':now(),
  }));
}
function seed() {
  const agents = headquartersRoster();
  agents.push({id:'eu-plan',name:'Lena',role:'德语内容策划员',room:'品牌营销',face:'👩🏻‍💻',org:'eu',heartbeat:now(),budget:0});
  agents.push({id:'eu-lead',name:'Miles',role:'分公司筹建负责人',room:'经营管理',face:'👨🏻‍💼',org:'eu',heartbeat:now(),budget:0});
  const examples = [
    ['customs','核验美国运动手套进口商','running','核对授权贸易记录','query'],
    ['research','美国运动手套品牌背调','running','整理企业证据','work'],
    ['contacts','核验采购联系人样本','failed','缺少来源核验','query'],
    ['sales','审核运动手套 OEM 开发信','waiting_approval','等候 CEO 审核','talk'],
    ['follow','整理样品跟进清单','running','核对跟进记录','work'],
    ['design','检查工厂素材版本','running','比对素材版本','work'],
    ['social','审核品牌内容排期','waiting_approval','等候 CEO 审核','talk'],
    ['intel','整理美国渠道情报','running','归纳渠道样本','query'],
  ];
  const tasks = examples.map(([agent,title,status,phase,kind],i)=>({id:'demo-'+i,agent,org:'hq',title,status,phase,kind,created:now(),cost:0}));
  return {
    orgs:[{id:'hq',name:'虚拟总部',business:'运动手套 OEM / ODM',market:'美国',budget:3000,status:'active',owner:'Jack',slots:30},
      {id:'eu',name:'欧洲骑行装备分公司',business:'骑行手套与配件 OEM',market:'欧洲',budget:600,status:'active',owner:'Miles',slots:4}],
    agents,tasks,grants:[],posts:[],crm:[],paused:false,
    events:tasks.filter(t=>t.status!=='running').map(t=>({id:randomUUID(),org:'hq',agent:t.agent,ref:t.id,message:t.title+' · '+t.phase,at:now()})),
  };
}
db.prepare('INSERT OR IGNORE INTO office VALUES (1, ?)').run(JSON.stringify(seed()));
const get = () => {
  const state=JSON.parse(db.prepare('SELECT body FROM office WHERE id=1').get().body);
  state.crm ??= [];
  state.assessments ??= [];
  state.reviews ??= [];
  state.salesLibrary ??= {};
  state.siteAnalytics ??= [];
  state.bingAnalytics ??= [];
  state.grokAssignments ??= [];
  state.phaseGoalVersions ??= [];
  return state;
};
db.exec('BEGIN IMMEDIATE');
try {
  const state=get();
  let changed=false;
  const previousDuties={
    lead:'拆解市场目标，跟踪进度、质量和预算。',
    sales:'准备开发信草稿，整理授权会话和询盘。',
    social:'维护内容排期、授权渠道和效果复盘。',
  };
  for(const position of headquartersRoster()){
    const current=state.agents.find(agent=>agent.org==='hq' && (agent.id===position.id || agent.role===position.role));
    if(!current){
      state.agents.push(position);
      changed=true;
    } else if(position.id==='site-seo' && current.id!==position.id && current.duty===position.duty){
      const previousId=current.id;
      current.id=position.id;
      for(const record of [...state.tasks,...state.events,...state.assessments,...state.reviews]){
        if(record.agent===previousId) record.agent=current.id;
        if(record.ref===previousId) record.ref=current.id;
      }
      changed=true;
    } else if(current.id==='customs' && current.role==='海关专员'){
      current.role=position.role;
      current.duty=position.duty;
      changed=true;
    } else if(!current.duty || current.duty===previousDuties[current.id] ||
      current.id==='sales' && current.duty==='负责客户开发、开发信和业务邮件、社媒询盘及已授权 WhatsApp 沟通跟进；将高意向客户交给跟单员。'){
      current.duty=position.duty;
      changed=true;
    }
  }
  for(const [id,duty] of [
    ['eu-plan','为德语市场准备本地化内容和用词说明。'],
    ['eu-lead','编制筹建方案和预算，在 CEO 授权范围内配置资源。'],
  ]){
    const agent=state.agents.find(item=>item.id===id);
    if(agent && !agent.duty){
      agent.duty=duty;
      changed=true;
    }
  }
  if(changed) db.prepare('UPDATE office SET body=? WHERE id=1').run(JSON.stringify(state));
  db.exec('COMMIT');
} catch(error){
  db.exec('ROLLBACK');
  throw error;
}
let simulatorHeartbeat=now();
setInterval(()=>{simulatorHeartbeat=now();},15000).unref();
function snapshot(state) {
  return {...state,publicDemo,grokEnabled:!publicDemo && Boolean(grokConnection()),siteAnalyticsConfigured:!publicDemo && analyticsConfigured(),bingAnalyticsConfigured:!publicDemo && bingConfigured(),
    phaseTaskCards:phaseTaskCards(state),
    agents:state.agents.map(agent=>agent.id==='mobile'?agent:{...agent,heartbeat:simulatorHeartbeat})};
}
const streams = new Set();
const fail = (message,code=400) => { throw Object.assign(new Error(message),{code}); };
const required = (value, label, max=180) => {
  if (typeof value !== 'string' || !value.trim() || value.trim().length > max) fail('请检查'+label);
  return value.trim();
};
const integer = (value,label,min,max) => {
  if (!Number.isSafeInteger(value) || value<min || value>max) fail('请检查'+label);
  return value;
};
const find = (list,id) => list.find(row=>row.id===id) || fail('未找到记录',404);
const audit = (s,org,message,agent=null,ref=null) => {
  s.events.unshift({id:randomUUID(),org,message,agent,ref,at:now()});
};
const orgReady = (s,org) => {
  if (s.paused || org.status!=='active') fail('全局或该办公室已暂停执行',409);
};
function reviewContext(state,body,orgId) {
  const agent=find(state.agents,body.agent);
  if(agent.org!==orgId) fail('岗位不属于当前办公室',403);
  if(typeof body.month!=='string' || !/^\d{4}-(0[1-9]|1[0-2])$/.test(body.month) || body.month>assessmentMonth()){
    fail('当前考核月份已变更',409);
  }
  const result=assessmentResult(agent,state.assessments,body.month,state.phaseOne);
  if(!result.needsReview || result.signature!==body.signature) fail('考核已更新，请重新打开复盘',409);
  const review=state.reviews.find(item=>item.agent===agent.id && item.org===orgId &&
    item.month===body.month && item.signature===result.signature);
  return {agent,result,review};
}
function createReview(state,agent,month,result) {
  const record={id:randomUUID(),agent:agent.id,org:agent.org,month,nextMonth:adjacentMonth(month,1),
    signature:result.signature,score:result.score};
  state.reviews.push(record);
  return record;
}
async function generateReview(body) {
  const connection=grokConnection();
  if(!connection) fail('Grok 尚未配置',503);
  const state=get();
  const org=find(state.orgs,body.org ?? 'hq');
  const {agent,result,review}=reviewContext(state,body,org.id);
  if(review?.submittedAt) fail('复盘已提交给 CEO',409);
  if(review?.grokDraft) return state;
  const pending=JSON.stringify([agent.id,body.month,result.signature]);
  if(activeDrafts.has(pending)) fail('Grok 正在起草复盘',409);
  const locale=Object.hasOwn(languages,body.locale)?body.locale:'zh-CN';
  const stats={period:body.month,nextPeriod:adjacentMonth(body.month,1),score:result.score,
    metrics:result.metrics.map(({metric,record},index)=>({
      metric:agent.kpi?'KPI '+(index+1):metric.key,
      kind:metric.kind,target:metric.target,actual:record.actual,weight:metric.weight,
    }))};
  activeDrafts.add(pending);
  try {
    let draft;
    try{
      draft=connection.type==='api'?await draftWithGrok({key:connection.key,model:grokModel,locale,stats}):
        await draftWithGrokBuild({binary:connection.binary,locale,stats});
    }
    catch{fail('Grok 未能生成草稿',502);}
    return updateState(latest=>{
      const context=reviewContext(latest,body,org.id);
      if(context.review?.submittedAt) fail('复盘已提交给 CEO',409);
      const record=context.review ?? createReview(latest,agent,body.month,result);
      record.grokDraft={...draft,provider:connection.type,model:connection.type==='api'?grokModel:'auto',at:now()};
      audit(latest,org.id,'Grok 已起草复盘',agent.id,record.id);
    });
  } finally {
    activeDrafts.delete(pending);
  }
}
const grantValid = (grant) => {
  if (grant.revoked || Date.parse(grant.expires)<=Date.now()) fail('筹建授权已失效',409);
};
const transitions = {
  start:[['queued'],'running','处理样本'], pause:[['queued','running'],'paused','由 CEO 暂停'],
  resume:[['paused'],'queued','等待开始'], cancel:[['queued','running','paused','waiting_approval'],'cancelled','由 CEO 取消'],
  approve:[['waiting_approval'],'queued','审批通过，等待开始'], reject:[['waiting_approval'],'cancelled','审批驳回'],
  complete:[['running'],'succeeded','演示结果已登记'], retry:[['failed'],'queued','等待重新核验'],
};

/** Map onSuccess.map fields from a source object onto a new input payload. */
function mapHandoffPayload(map, source = {}) {
  const payload = {};
  if (!map) return payload;
  for (const [to, from] of Object.entries(map)) {
    if (source[from] !== undefined) payload[to] = source[from];
  }
  return payload;
}

/**
 * After a task succeeds, optionally create downstream work from workflow.onSuccess.
 * Does nothing if already handed off, handoff is ceo, or shouldHandoff fails.
 * Manual handoff action remains available as a fallback.
 */
function tryAutoHandoff(s, org, source) {
  if (source.status !== 'succeeded' || source.handoffTask || source.id.startsWith('demo-')) return;
  const plan = source.workflow?.onSuccess;
  if (!plan || plan.notify) {
    if (plan?.notify && plan.notify !== 'ceo') {
      audit(s, org.id, source.title + ' · 已通知 ' + plan.notify, source.agent, source.id);
    }
    return;
  }
  if (plan.afterApproval && source.decision?.result !== 'approve') return;
  const output = source.output && typeof source.output === 'object' ? source.output : {};
  if (!shouldHandoff(source.agent, output, plan)) return;

  const targetRole = plan.create || source.workflow.handoff;
  if (!targetRole || targetRole === 'ceo') return;

  const agent = s.agents.find(a => a.org === org.id && a.id === targetRole);
  if (!agent) {
    audit(s, org.id, source.title + ' · 自动交接失败：未找到岗位 ' + targetRole, source.agent, source.id);
    return;
  }

  let items;
  if (plan.perItem) {
    const candidates = Array.isArray(output.candidates) ? output.candidates : [];
    const seen = new Set();
    items = candidates.filter(item => {
      if (!item || typeof item.name !== 'string' || !item.name.trim() ||
        !isCompanyUrl(item.url) || typeof item.evidence !== 'string' || !item.evidence.trim()) return false;
      const domain = new URL(item.url).hostname.replace(/^www\./,'');
      if (seen.has(domain)) return false;
      seen.add(domain);
      return true;
    });
    if (!items.length) return;
  } else {
    items = [output];
  }

  let firstId = null;
  for (const item of items) {
    const merged = { ...output, ...item };
    const payload = mapHandoffPayload(plan.map, merged);
    // Keep identity fields available even if map omitted them
    if (merged.companyName && payload.companyName === undefined) payload.companyName = merged.companyName;
    if (merged.companyUrl && payload.companyUrl === undefined) payload.companyUrl = merged.companyUrl;

    const titleBase = item.name || item.companyName || source.title;
    const title = plan.perItem ? `${agent.role} · ${titleBase}` : `${agent.role} · ${source.title}`;
    const task = newTask(s, org, agent, title, source.kind);
    task.sourceTask = source.id;
    task.input = payload;
    if (source.brief) task.brief = source.brief;
    s.tasks.unshift(task);
    if (!firstId) firstId = task.id;
  }
  source.handoffTask = firstId;
  source.autoHandoffAt = now();
  audit(s, org.id, '自动交接 · ' + source.title + ' → ' + agent.role + (items.length > 1 ? ` ×${items.length}` : ''), agent.id, firstId);
}

function apply(s,body) {

  const org = find(s.orgs,body.org ?? 'hq');
  switch(body.action) {
    case 'phase-card-update': {
      if(org.id!=='hq') fail('只能设置总部任务卡',403);
      const card=phaseTaskCards(s).find(item=>item.agent===body.agent);
      if(!card) fail('未找到岗位任务卡',404);
      if(card.effective!==body.effective || card.revision!==body.revision) fail('任务卡已更新，请重新打开再编辑',409);
      if(!Array.isArray(body.counts) || body.counts.length!==card.days.length) fail('请完整提交五个工作日的任务数量');
      const counts=card.days.map((day,index)=>{
        const submitted=body.counts[index];
        if(!Array.isArray(submitted) || submitted.length!==day.length) fail('岗位任务项已变更',409);
        return day.map((target,i)=>integer(submitted[i],target.name+'任务数量',0,target.max));
      });
      if(counts.every((day,index)=>day.every((count,i)=>count===card.days[index][i].count))) return false;
      s.phaseGoalVersions.push({agent:card.agent,effective:card.effective,revision:randomUUID(),counts,updatedAt:now()});
      audit(s,org.id,'已更新岗位任务数量，生效日 '+card.effective,card.agent);
      return;
    }
    case 'grok-work-enqueue': {
      orgReady(s,org);
      if(org.id!=='hq') fail('Grok 工作队列仅适用于总部',403);
      const kind=required(body.kind,'任务类型');
      const plan=Object.hasOwn(grokPlans,kind)?grokPlans[kind]:null;
      if(!plan || plan.automatic) fail('请选择可指派的 Grok 工作');
      if(body.publicConfirmed!==true) fail('请确认输入只使用公开或脱敏业务摘要');
      const evidence=required(body.evidence,'公开来源或脱敏业务摘要',900);
      if(/\b[^\s@]+@[^\s@]+\.[^\s@]+|\b(?:Bearer\s+\S+|(?:xai|sk|grok)[-_][a-z0-9_-]{12,})/i.test(evidence))
        fail('请去除邮箱地址和凭据后重试');
      const channel=kind==='acquisition'?body.channel:null;
      if(kind==='acquisition' && !leadChannels.includes(channel)) fail('请选择有效获客渠道');
      const company=body.company?find(s.crm,body.company):null;
      if(company && (company.org!==org.id || company.type!=='company')) fail('企业不属于总部',403);
      const sourceTask=body.task?find(s.tasks,body.task):null;
      if(sourceTask && (sourceTask.org!==org.id || sourceTask.agent!==plan.role)) fail('请选择对应岗位的总部任务',403);
      const stats={evidence,channel,companyDomain:company?.identity ?? null};
      if(s.grokAssignments.some(job=>job.kind===kind && ['queued','running'].includes(job.status) &&
        JSON.stringify(job.stats)===JSON.stringify(stats))) fail('同一任务已在队列',409);
      const job={id:randomUUID(),kind,agent:plan.role,org:'hq',status:'queued',stats,
        company:company?.id,task:sourceTask?.id,created:now()};
      s.grokAssignments.unshift(job);
      audit(s,org.id,'已指派 Grok · '+plan.name,plan.role,job.id);
      return;
    }
    case 'grok-work-review': {
      const job=find(s.grokAssignments,body.id);
      if(org.id!==job.org) fail('任务不属于当前办公室',403);
      if(job.status!=='draft') fail('只有已生成的草稿可以核对',409);
      job.status='reviewed';
      job.reviewedAt=now();
      audit(s,org.id,'已核对 Grok 草稿 · '+grokPlans[job.kind].name,job.agent,job.id);
      return;
    }
    case 'sales-feedback': {
      orgReady(s,org);
      if(org.id!=='hq') fail('仅总部外贸业务员使用',403);
      const message=salesMessages.get(body.id);
      if(!message) fail('未找到话术',404);
      const entry=s.salesLibrary[message.id] ??= {versions:[],feedback:[]};
      const version=body.version;
      if(version!=='base' && !entry.versions.some(item=>item.id===version && item.adoptedAt)) fail('版本不可登记',409);
      const batch=required(body.batch,'结果批次编号',70).toLowerCase();
      if(entry.feedback.some(item=>item.batch===batch && item.version===version)) fail('该版本已登记此批次',409);
      const used=integer(body.used,'实际使用数',1,100000);
      const replies=integer(body.replies,'有效回复数',0,used);
      const qualified=integer(body.qualified,'合格询盘数',0,replies);
      entry.feedback.push({batch,version,used,replies,qualified,at:now()});
      return;
    }
    case 'sales-adopt':
    case 'sales-dismiss': {
      orgReady(s,org);
      if(org.id!=='hq') fail('仅总部外贸业务员使用',403);
      const entry=s.salesLibrary[body.id];
      const version=entry?.versions.find(item=>item.id===body.version);
      if(!version || version.adoptedAt || version.dismissedAt) fail('该版本已处理或不存在',409);
      if(body.action==='sales-adopt'){
        version.adoptedAt=now();
        entry.active=version.id;
      } else version.dismissedAt=now();
      return;
    }
    case 'global': {
      s.paused = !s.paused;
      audit(s,'hq',s.paused?'CEO 暂停全局执行':'CEO 恢复全局执行');
      return;
    }
    case 'orgState': {
      if(org.id==='hq') fail('总部可使用全局暂停');
      if(org.status==='building' && !s.agents.some(a=>a.org===org.id)) fail('请先配置至少一个岗位',409);
      org.status = org.status==='active'?'paused':'active';
      audit(s,org.id,'办公室状态更新为 '+org.status);
      return;
    }
    case 'grant': {
      const grant={id:randomUUID(),owner:required(body.owner,'筹建负责人'),market:required(body.market,'市场'),
        limit:integer(body.limit,'筹建次数',1,10),slots:integer(body.slots,'岗位名额',1,30),
        budget:integer(body.budget,'预算上限',0,3000),expires:nextDay(),used:0,reserved:0,revoked:false,
        issuer:'Jack',channel:'本地演练'};
      s.grants.push(grant);
      audit(s,'hq','已为 '+grant.owner+' 签发筹建授权',null,grant.id);
      return;
    }
    case 'revoke': {
      const grant=find(s.grants,body.id);
      if (!grant.revoked) {
        grant.revoked=now();
        audit(s,'hq','已撤销 '+grant.owner+' 的筹建授权',null,grant.id);
      }
      return;
    }
    case 'branch': {
      const grant=body.grant ? find(s.grants,body.grant) : null;
      if(grant) grantValid(grant);
      const budget=integer(body.budget,'分公司预算',0,3000);
      const market=required(body.market,'目标市场');
      if(grant && (grant.used>=grant.limit || grant.reserved+budget>grant.budget || market!==grant.market)) fail('超出筹建授权范围',409);
      const hq=s.orgs[0];
      if(s.orgs.slice(1).reduce((sum,item)=>sum+item.budget,0)+budget>hq.budget) fail('超出总部剩余可分配预算',409);
      const branch={id:randomUUID(),name:required(body.name,'分公司名称'),business:required(body.business,'主营业务'),
        market,budget,owner:grant?.owner ?? required(body.owner,'负责人'),status:'building',slots:grant?.slots ?? 6,grant:grant?.id};
      if(s.orgs.some(o=>o.name===branch.name)) fail('分公司名称已存在',409);
      if(grant){grant.used++;grant.reserved+=budget;}
      s.orgs.push(branch);
      audit(s,branch.id,'分公司进入筹建',null,branch.id);
      return;
    }
    case 'agent': {
      if (org.status==='paused') fail('办公室已暂停',409);
      if(body.delegated) {
        const grant = find(s.grants,org.grant);
        grantValid(grant);
      }
      if(s.agents.filter(a=>a.org===org.id).length>=org.slots) fail('已达到岗位名额',409);
      const budget=integer(body.budget,'岗位预算',0,org.budget);
      const committed=s.agents.filter(a=>a.org===org.id).reduce((sum,a)=>sum+a.budget,0);
      if(committed+budget>org.budget) fail('超出办公室岗位预算',409);
      const room=required(body.room,'部门');
      if(!['经营管理','企业研究','销售与跟单','品牌营销'].includes(room)) fail('部门无效');
      const kpi=required(body.kpi,'KPI 名称');
      const agent={id:randomUUID(),org:org.id,role:required(body.role,'岗位'),
        name:required(body.name,'员工名称'),room,face:'🧑🏻‍💼',budget,heartbeat:now(),
        duty:required(body.duty,'职责'),kpi,target:integer(body.target,'KPI 目标',1,100000)};
      s.agents.push(agent);
      audit(s,org.id,'已创建工位 · '+agent.role,agent.id,agent.id);
      return;
    }
    case 'task': {
      orgReady(s,org);
      const agent=find(s.agents,body.agent);
      if(agent.org!==org.id) fail('岗位不属于当前办公室',403);
      const template=workflowFor(agent.id);
      const standard=body.preset==='on';
      if(standard && !template) fail('该岗位暂无标准任务',409);
      const title=standard?template.steps.at(-1):required(body.title,'任务名称');
      const task=newTask(s,org,agent,title,body.kind,Boolean(body.approval));
      if(standard) task.standard=true;
      if(standard && body.title) task.brief=required(body.title,'任务范围',180);
      s.tasks.unshift(task);
      audit(s,org.id,'已指派 · '+task.title,agent.id,task.id);
      return;
    }
    case 'assessment': {
      const agent=find(s.agents,body.agent);
      if(agent.org!==org.id) fail('岗位不属于当前办公室',403);
      const month=assessmentMonth();
      if(body.month!==month) fail('当前考核月份已变更',409);
      const metric=assessmentFor(agent).find(item=>item.key===body.metric);
      if(!metric || !isValidActual(metric,body.actual)) fail('考核实际值无效');
      const evidence=required(body.evidence,'来源或核验依据',500);
      const record={org:org.id,agent:agent.id,month,metric:metric.key,actual:body.actual,evidence,updated:now()};
      const at=s.assessments.findIndex(a=>a.agent===agent.id && a.org===org.id && a.month===month && a.metric===metric.key);
      if(at===-1) s.assessments.push(record);
      else s.assessments[at]=record;
      audit(s,org.id,'已登记岗位实绩 · '+metric.key,agent.id,agent.id);
      return;
    }
    case 'phase-receipts': {
      orgReady(s,org);
      const day=s.phaseOne?.days.find(item=>item.day===body.day);
      if(org.id!=='hq' || !day || day.closed || day.day!==beijingDay()) fail('只能登记总部当日尚未关账的任务',409);
      const job=day.jobs.find(item=>item.agent===body.agent);
      const metric=job?.targets[body.metric];
      if(!Number.isSafeInteger(body.metric) || !metric) fail('未找到考核任务',404);
      if(!metric.count) fail('此项当天不考核',409);
      if(['lead','engineer','finance'].includes(job.agent) || job.agent==='hr' && body.metric===0) fail('该项由系统生成凭证',409);
      let outcome;
      if(job.agent==='hr'){
        if(Date.now()<hrDayStart(day.day) || job.targets[0].count && !job.targets[0].receipts.length) fail('AI HR 在北京时间 10:30 完成首项核对后开始登记',409);
        const allowed=body.metric===1?['sampled','no-samples']:['handoff','no-issues'];
        if(!allowed.includes(body.outcome)) fail('请选择实际复核结果');
        if(body.metric===1 && (body.outcome==='sampled')!==phaseHasBusinessSamples(day)) fail('抽检结论与当天业务凭证不符',409);
        if(body.metric===2 && job.targets[1].count && !job.targets[1].receipts.length) fail('请先完成证据抽检或登记无样本',409);
        if(body.outcome==='no-issues' && missingPhaseRoles(s,day).length) fail('还有未覆盖岗位，请登记异常交接',409);
        outcome=body.outcome;
      }
      const evidence=required(body.evidence,'真实成果核验依据',500);
      let refs=required(body.refs,'真实成果编号',12000).split(/\r?\n/)
        .map(value=>required(value,'真实成果编号',180).toLowerCase());
      if(refs.some(ref=>ref.startsWith('demo-') || ref.startsWith('sim-'))) fail('模拟回执不可计分');
      if(['customs','research'].includes(job.agent) || job.agent==='sales' && body.metric===0){
        refs=refs.map(ref=>ref.replace(/^www\./,''));
        if(refs.some(ref=>!/^([a-z0-9-]+\.)+[a-z0-9-]+$/.test(ref))) fail('请按每行一个企业官网域名登记');
      }
      const repeating=['follow','expansion','mobile','hr'].includes(job.agent);
      const prior=s.phaseOne.days.filter(item=>!repeating || item===day);
      const seen=new Set(prior.flatMap(item=>item.jobs.filter(entry=>entry.agent===job.agent)
        .flatMap(entry=>entry.targets.flatMap(target=>target.receipts.map(receipt=>receipt.ref)))));
      for(const ref of refs){
        if(seen.has(ref)) fail('成果凭证已计入该岗位考核',409);
        seen.add(ref);
      }
      const at=now();
      metric.receipts.push(...refs.map(ref=>({ref,evidence,at,...(outcome?{outcome}:{})})));
      audit(s,org.id,'已登记第一阶段成果 · '+metric.name,job.agent,day.day);
      return;
    }
    case 'review-submit': {
      const {agent,result,review}=reviewContext(s,body,org.id);
      if(review?.submittedAt) fail('复盘已提交给 CEO',409);
      const record=review ?? createReview(s,agent,body.month,result);
      record.causes=required(body.causes,'未达成因素',1500);
      record.plan=required(body.plan,'下月达成计划',1500);
      record.checkpoint=required(body.checkpoint,'成长检查点',1500);
      record.submittedAt=now();
      audit(s,org.id,'复盘已提交给 CEO',agent.id,record.id);
      return;
    }
    case 'review-ack': {
      const review=find(s.reviews,body.id);
      if(review.org!==org.id) fail('岗位不属于当前办公室',403);
      if(!review.submittedAt) fail('该状态不支持此操作',409);
      if(!review.acknowledgedAt){
        review.acknowledgedAt=now();
        audit(s,org.id,'CEO 已阅复盘',review.agent,review.id);
      }
      return;
    }
    case 'handoff': {
      orgReady(s,org);
      const source=find(s.tasks,body.id);
      if(source.org!==org.id) fail('任务不属于当前办公室',403);
      if(source.status!=='succeeded' || !source.workflow || source.workflow.handoff==='ceo') fail('该状态不支持此操作',409);
      if(source.handoffTask) fail('该状态不支持此操作',409);
      if(source.workflow.requirement && body.confirmed!==true) fail('请确认已满足交接条件',409);
      const agent=find(s.agents,source.workflow.handoff);
      if(agent.org!==org.id) fail('岗位不属于当前办公室',403);
      const task=newTask(s,org,agent,source.title,source.kind);
      if(source.standard) {
        task.title=task.workflow?.steps.at(-1) ?? source.title;
        task.standard=true;
        if(source.brief) task.brief=source.brief;
      }
      task.sourceTask=source.id;
      if(source.input || source.output) task.input={...source.input,...mapHandoffPayload(source.workflow.onSuccess?.map,source.output)};
      source.handoffTask=task.id;
      if (source.workflow.requirement) source.handoffConfirmedAt=now();
      s.tasks.unshift(task);
      audit(s,org.id,'已交接 · '+source.title,agent.id,task.id);
      return;
    }
    case 'crm': {
      const type=body.type;
      if(!['company','contact','inquiry'].includes(type)) fail('未知 CRM 类型');
      const record={id:randomUUID(),org:org.id,type,created:now(),name:required(body.name,'名称'),
        evidence:required(body.evidence,'来源或核验依据',500), verified:body.verified==='on'};
      if(type==='company'){
        let url;
        try{url=new URL(required(body.identity,'企业官网'));}catch{fail('请填写完整的企业官网地址');}
        if(!['https:','http:'].includes(url.protocol) || !url.hostname.includes('.')) fail('企业官网无效');
        record.identity=url.hostname.replace(/^www\./,'');
        if(body.channel){
          if(!phaseChannels.includes(body.channel)) fail('获客渠道无效');
          record.channel=body.channel;
        }
      } else {
        const company=find(s.crm,body.company);
        if(company.type!=='company' || company.org!==org.id) fail('企业不属于当前办公室',403);
        record.company=company.id;
        record.identity=required(body.identity,type==='contact'?'商务岗位':'询盘要点').toLocaleLowerCase();
      }
      if(s.crm.some(r=>r.org===org.id && r.type===type && r.company===record.company &&
        r.identity===record.identity && (type!=='contact' || r.name.toLocaleLowerCase()===record.name.toLocaleLowerCase())))
        fail('已有相同记录',409);
      s.crm.unshift(record);
      if(['company','contact'].includes(record.type)) countCrmResult(s,record);
      audit(s,org.id,'登记 CRM 记录 · '+record.name,null,record.id);
      return;
    }
    case 'transition': {
      const task=find(s.tasks,body.id);
      if(task.org!==org.id) fail('任务不属于当前办公室',403);
      if(body.op==='step'){
        orgReady(s,org);
        const workflow=task.workflow;
        const index=workflow?.results.length;
        if(task.status!=='running' || !workflow || body.step!==index || index>=workflow.steps.length)
          fail('该状态不支持此操作',409);
        const evidence=required(body.evidence,'演示结果与核验依据',500);
        workflow.results.push({evidence,at:now()});
        task.phase=workflow.steps[index+1] ?? '待登记最终成果';
        audit(s,org.id,task.title+' · '+workflow.steps[index],task.agent,task.id);
        return;
      }
      const rule=Object.hasOwn(transitions,body.op) ? transitions[body.op] : null;
      if(!rule?.[0].includes(task.status)) fail('该状态不支持此操作',409);
      if(['start','complete','resume','retry','approve'].includes(body.op)) orgReady(s,org);
      if(body.op==='start' && s.tasks.some(t=>t.agent===task.agent && t.status==='running' &&
        (!t.id.startsWith('demo-') || task.id.startsWith('demo-')))) fail('该员工已有进行中的任务',409);
      if(body.op==='complete' && task.workflow && task.workflow.results.length!==task.workflow.steps.length)
        fail('请先完成全部步骤',409);
      const evidence=body.op==='complete'?required(body.evidence,'演示结果与核验依据',500):null;
      task.status=rule[1];
      task.phase=body.op==='start' && task.workflow
        ? task.workflow.steps[task.workflow.results.length] ?? '待登记最终成果' : rule[2];
      if(evidence){
        task.evidence=evidence;
        task.completedAt=now();
      }
      if(body.op==='complete' && body.output && typeof body.output==='object'){
        task.output=body.output;
      }
      if(body.op==='approve' || body.op==='reject') task.decision={by:'Jack',at:now(),result:body.op};
      find(s.agents,task.agent).heartbeat=now();
      audit(s,org.id,task.title+' · '+task.phase,task.agent,task.id);
      if(body.op==='complete') tryAutoHandoff(s,org,task);
      return;
    }
    case 'execute': {
      orgReady(s,org);
      const task=find(s.tasks,body.id);
      if(task.org!==org.id) fail('任务不属于当前办公室',403);
      if(task.status!=='running') fail('仅进行中的任务可执行',409);
      if(!canExecuteRole(task.agent)) fail('该岗位尚未接入最小执行器（当前支持 research/contacts/sales/follow）',400);
      if(task.agent==='sales' && task.decision?.result!=='approve') fail('请先完成业务员任务审批',409);
      const input={...task.input};
      for(const key of ['companyName','companyUrl','evidence','intentLevel','intentEvidence','crmNote']){
        if(body.input?.[key]!==undefined && body.input[key]!==''){
          input[key]=required(body.input[key],key,500);
        }
      }
      if(Array.isArray(body.input?.contactList)){
        if(body.input.contactList.length>20 || !body.input.contactList.every(hasListedContact))
          fail('请为联系人提供名称、岗位、公开渠道及来源网址');
        input.contactList=body.input.contactList.map(({name,title,channel,value,source})=>({
          name:required(name,'联系人',180),title:required(title,'岗位',180),channel:required(channel,'渠道',50),
          value:required(value,'公开渠道地址',500),source:required(source,'来源网址',500),verified:false,
        }));
      }
      if(input.companyUrl && !isCompanyUrl(input.companyUrl)) fail('请填写有效的企业官网地址');
      const missing=missingInput(task.agent,input);
      if(missing.length) fail('请补充任务输入：'+missing.join('、'));
      task.input=input;
      const result=executeRole(task.agent,task,{});
      if(!result) fail('执行器无结果',500);
      // Fill step results so complete is not blocked by empty checklist
      if(task.workflow){
        const lines=result.stepLines||[];
        task.workflow.results=task.workflow.steps.map((step,i)=>task.workflow.results[i] ?? ({
          evidence:lines[i]||result.evidence||step,
          at:now(),
        }));
        task.phase='待登记最终成果';
      }
      task.output=result.output;
      task.executeAt=now();
      task.phase=task.phase||'执行完成，待确认结果';
      find(s.agents,task.agent).heartbeat=now();
      audit(s,org.id,task.title+' · 最小执行器已产出结构化结果',task.agent,task.id);
      // Optional one-shot finish: body.finish===true → complete + auto handoff
      if(body.finish===true){
        task.status='succeeded';
        task.evidence=result.evidence;
        task.completedAt=now();
        task.phase='演示结果已登记';
        audit(s,org.id,task.title+' · '+task.phase,task.agent,task.id);
        tryAutoHandoff(s,org,task);
      }
      return;
    }
    case 'post': {
      orgReady(s,org);
      const key=required(body.key,'发布单唯一键');
      if(s.posts.some(p=>p.org===org.id && p.key===key)) fail('发布单已存在',409);
      const post={id:randomUUID(),org:org.id,key,account:required(body.account,'演示账号'),
        device:required(body.device,'演示设备'),asset:required(body.asset,'素材版本'),scheduled:required(body.scheduled,'计划时间'),status:'待 CEO 审批'};
      if(!Number.isFinite(Date.parse(post.scheduled))) fail('计划时间无效');
      s.posts.unshift(post);
      audit(s,org.id,'已创建演示发布单',null,post.id);
      return;
    }
    case 'postStep': {
      const post=find(s.posts,body.id);
      if(post.org!==org.id) fail('发布单不属于当前办公室',403);
      orgReady(s,org);
      const rules={'待 CEO 审批':['已审批','已取消'],'已审批':['已送达手机','设备离线','授权已撤销'],
        '已送达手机':['待手机确认','账号不匹配','授权已撤销'],'待手机确认':['平台处理中','确认超时','授权已撤销'],
        '平台处理中':['结果待核验','模拟回执已登记','平台失败'],'结果待核验':['模拟回执已登记','平台失败']};
      if(!rules[post.status]?.includes(body.status)) fail('发布状态已变化或操作无效',409);
      if(body.status==='待手机确认' && Date.parse(post.scheduled)>Date.now()) fail('尚未到达计划时间',409);
      if(body.status==='已审批') post.approval={by:'Jack',at:now()};
      if(body.status==='模拟回执已登记') post.receipt='SIM-'+post.id;
      post.status=body.status;
      audit(s,org.id,'演示手机发布 · '+post.status,null,post.id);
      return;
    }
    default: fail('未知操作');
  }
}
function newTask(state,org,agent,title,kind,requestedApproval=false){
  const template=workflowFor(agent.id);
  const approvals=requestedApproval || template?.approval;
  const task={
    id:randomUUID(),org:org.id,agent:agent.id,title,kind:kind==='query'?'query':'work',
    status:approvals?'waiting_approval':'queued',phase:approvals?'等候 CEO 审核':'等待开始',created:now(),cost:0,
  };
  if(template){
    const recipient=state.agents.find(candidate=>candidate.org===org.id && candidate.id===template.handoff);
    task.workflow={revision:workflowRevision,steps:[...template.steps],results:[],handoff:recipient?.id ?? 'ceo',
      requirement:recipient?handoffRequirements[agent.id]:undefined,
      // Snapshot cycle contract so later engine changes do not rewrite in-flight tasks
      onSuccess:template.onSuccess || null,
      inputSchema:template.input || [],
      outputSchema:template.output || [],
    };
  }
  return task;
}
function updateState(update) {
  db.exec('BEGIN IMMEDIATE');
  try {
    const state=get();
    if(update(state)===false){
      db.exec('COMMIT');
      return state;
    }
    db.prepare('UPDATE office SET body=? WHERE id=1').run(JSON.stringify(state));
    db.exec('COMMIT');
    for(const res of streams) res.write('event: change\ndata: {}\n\n');
    return state;
  } catch(error) {
    db.exec('ROLLBACK');
    throw error;
  }
}
const phaseEnabled=!publicDemo && process.env.OFFICE_PHASE_ONE!=='0';
let grokWorkRunning=false;
async function runGrokWork(){
  if(grokWorkRunning) return;
  grokWorkRunning=true;
  let task;
  try {
    const connection=grokConnection();
    const updated=updateState(state=>{
      if(state.paused) return false;
      let changed=false;
      for(const candidate of aggregateGrokWork(state)){
        if(state.grokAssignments.some(job=>job.kind===candidate.kind && job.ref===candidate.ref)) continue;
        state.grokAssignments.unshift({...candidate,id:randomUUID(),org:'hq',status:'queued',created:now()});
        changed=true;
      }
      task=connection?state.grokAssignments.slice().reverse().find(job=>(job.status==='queued' ||
        job.status==='running' && Date.now()-Date.parse(job.startedAt)>180000) &&
        (!job.retryAt || Date.parse(job.retryAt)<=Date.now())):null;
      if(!task) return changed;
      task.attempts=(task.attempts ?? 0)+1;
      task.status='running';
      task.startedAt=now();
    });
    if(!task || updated.paused) return;
    const plan=grokPlans[task.kind];
    const search=Boolean(plan.search && task.stats.channel!=='WhatsApp' && task.stats.channel!=='海关数据' && task.stats.channel!=='Google 地图');
    const options={locale:'zh-CN',purpose:task.kind,stats:{...task.stats,liveSearchEnabled:search && connection.type==='api'}};
    const draft=connection.type==='api'
      ?await draftWithGrok({...options,key:connection.key,model:grokModel,search})
      :await draftWithGrokBuild({...options,binary:connection.binary});
    updateState(state=>{
      const record=state.grokAssignments.find(job=>job.id===task.id);
      record.status='draft';
      record.draft=draft;
      record.finishedAt=now();
      audit(state,'hq','Grok 草稿待核对 · '+plan.name,task.agent,task.id);
    });
  } catch(error){
    if(task) updateState(state=>{
      const record=state.grokAssignments.find(job=>job.id===task.id);
      record.status=record.attempts>=3?'failed':'queued';
      record.retryAt=new Date(Date.now()+30*60000).toISOString();
      record.error='Grok 未返回可用草稿，请检查连接和模型权限。';
    });
    else console.error('Grok 工作队列读取失败。',error.name);
  } finally {
    grokWorkRunning=false;
  }
}
let bingRefreshing=false;
async function syncBingAnalytics(){
  if(!bingConfigured() || bingRefreshing) return;
  const today=beijingDay();
  if(get().bingAnalytics.some(report=>beijingDay(new Date(report.updatedAt))===today)) return;
  bingRefreshing=true;
  try{
    const reports=summarizeBing(await bingSearchRows(process.env.OFFICE_BING_CREDENTIALS_FILE),analyticsPeriods());
    if(reports.length) updateState(state=>{
      state.bingAnalytics=state.bingAnalytics.filter(old=>!reports.some(report=>report.month===old.month));
      state.bingAnalytics.push(...reports);
    });
  } catch(error) {
    console.error('独立站 Bing Webmaster 同步未完成。请检查只读授权和站点。',error.name);
  } finally {
    bingRefreshing=false;
  }
}

let nextAnalyticsAttempt=0;
let analyticsRunning=false;
async function syncSiteAnalytics(){
  if(!analyticsConfigured() || analyticsRunning || Date.now()<nextAnalyticsAttempt) return;
  analyticsRunning=true;
  nextAnalyticsAttempt=Date.now()+3600000;
  try{
    const today=beijingDay();
    const existing=get().siteAnalytics;
    const periods=analyticsPeriods().filter(period=>{
      const stored=existing.find(item=>item.month===period.startDate.slice(0,7));
      if(!stored || !stored.closed && period.closed) return true;
      return beijingDay(new Date(stored.updatedAt))!==today && (!period.closed || Number(today.slice(-2))<=4);
    });
    if(!periods.length) return;
    const token=await googleAnalyticsToken(process.env.OFFICE_GA4_CREDENTIALS_FILE);
    for(const period of periods){
      const report=await fetchSiteAnalytics({property:process.env.OFFICE_GA4_PROPERTY_ID,token,period});
      updateState(state=>{
        state.siteAnalytics=state.siteAnalytics.filter(item=>item.month!==report.month);
        state.siteAnalytics.push(report);
      });
    }
  } catch(error) {
    console.error('独立站 GA4 同步未完成。请核对服务身份、数据权限与 GA4 属性配置。',error.name);
  } finally {
    analyticsRunning=false;
  }
}
const salesMessages=new Map([...templates,...scripts].map(item=>[item.id,item]));
let salesOptimizationRunning=false;
async function optimizeSales(){
  if(salesOptimizationRunning) return;
  const state=get();
  const connection=grokConnection();
  if(!connection || state.paused) return;
  for(const [id,entry] of Object.entries(state.salesLibrary)){
    const source=salesMessages.get(id);
    if(!source || entry.versions.some(version=>!version.adoptedAt && !version.dismissedAt)) continue;
    const active=entry.active ?? 'base';
    const totals=entry.feedback.filter(item=>item.version===active).reduce((sum,item)=>({
      used:sum.used+item.used,replies:sum.replies+item.replies,qualified:sum.qualified+item.qualified,
    }),{used:0,replies:0,qualified:0});
    if(totals.used<10 || entry.attempt?.version===active &&
      ((!entry.attempt.failed && totals.used-entry.attempt.used<10) || Date.now()-Date.parse(entry.attempt.at)<86400000)) continue;
    const current=entry.versions.find(item=>item.id===active);
    salesOptimizationRunning=true;
    try {
      updateState(s=>{s.salesLibrary[id].attempt={version:active,used:totals.used,at:now()};});
      const stats={kind:source.subject?'email':'conversation',message:current?.plan ?? [source.subject,source.body].filter(Boolean).join('\n'),...totals};
      const options={locale:'zh-CN',stats,purpose:'sales'};
      const draft=connection.type==='api'?await draftWithGrok({...options,key:connection.key,model:grokModel}):
        await draftWithGrokBuild({...options,binary:connection.binary});
      updateState(s=>{s.salesLibrary[id].versions.push({...draft,id:randomUUID(),base:active,totals,created:now()});});
    } catch {
      updateState(s=>{s.salesLibrary[id].attempt.failed=true;});
    } finally {
      salesOptimizationRunning=false;
    }
    return;
  }
}
function phaseTick(){
  if(phaseEnabled) updateState(state=>syncPhaseOne(state));
}
phaseTick();
setInterval(()=>{
  try { phaseTick(); } catch(error){ console.error('第一阶段排程失败',error); }
},15000).unref();
const pages={
  '/':['index.html','text/html'],
  '/app.js':['app.js','text/javascript'],
  '/sales-library':['sales-library.html','text/html'],
  '/sales-library.js':['sales-library.js','text/javascript'],
  '/sales-content.js':['sales-content.js','text/javascript'],
  '/workflows.js':['workflows.js','text/javascript'],
  '/assessment.js':['assessment.js','text/javascript'],
  '/locale.js':['locale.js','text/javascript'],
  '/style.css':['style.css','text/css'],
  '/office.css':['office.css','text/css'],
  '/office-scene.png':['office-scene.png','image/png'],
};
const demoPages=new Set(['/', '/app.js', '/workflows.js', '/assessment.js', '/locale.js',
  '/style.css', '/office.css', '/office-scene.png']);
const server=createServer(async(req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','no-referrer');
    res.setHeader('Cache-Control','no-store');
    res.setHeader('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'self'; base-uri 'none'; form-action 'self'");
  const hosts=['127.0.0.1','localhost'].map(host=>host+':'+server.address().port);
  const send=(status,value)=>{
    res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'});
    res.end(JSON.stringify(value));
  };
  try {
    if(!hosts.includes(req.headers.host)) return send(403,{error:'仅允许本机访问'});
    const path=new URL(req.url,'http://localhost').pathname;
    if(publicDemo){
      if(req.method!=='GET') return send(405,{error:'公开演示为只读'});
      if(path==='/api/events') return res.writeHead(204).end();
      if(path!=='/api/state' && !demoPages.has(path)) return send(404,{error:'未找到页面'});
    }
    if(path==='/api/events' && req.method==='GET'){
      res.writeHead(200,{'Content-Type':'text/event-stream','Connection':'keep-alive'});
      res.write(': connected\n\n');
      streams.add(res);
      const keep=setInterval(()=>res.write(': heartbeat\n\n'),15000);
      res.on('close',()=>{streams.delete(res);clearInterval(keep);});
      return;
    }
    if(path==='/api/state' && req.method==='GET'){
      phaseTick();
      return send(200,snapshot(get()));
    }
    if(path==='/api/actions' && req.method==='POST') {
      if (req.headers.origin && req.headers.origin!=='http://'+req.headers.host) return send(403,{error:'请求来源无效'});
      if (!req.headers['content-type']?.startsWith('application/json')) return send(415,{error:'需要 JSON 请求'});
      let raw='';
      for await (const chunk of req){
        raw+=chunk;
        if(raw.length>16384) fail('请求过长',413);
      }
      let body;
      try{body=JSON.parse(raw);}catch{fail('JSON 格式有误');}
      if(!body || typeof body!=='object' || Array.isArray(body)) fail('表单内容无效');
      phaseTick();
      const state=body.action==='review-grok'?await generateReview(body):updateState(current=>apply(current,body));
      if(['sales-feedback','sales-adopt'].includes(body.action)) void optimizeSales();
      if(body.action==='grok-work-enqueue') void runGrokWork();
      return send(200,snapshot(state));
    }
    if(Object.hasOwn(pages,path) && req.method==='GET'){
      const [file,type]=pages[path];
      const content=await readFile(resolve(root,'public',file));
      res.writeHead(200,{'Content-Type':type+(type.startsWith('text/')?'; charset=utf-8':'')});
      return res.end(content);
    }
    send(404,{error:'未找到页面'});
  } catch(error){
    if(!error.code || typeof error.code!=='number') console.error(error);
    if(!res.headersSent) send(typeof error.code==='number'?error.code:500,{error:typeof error.code==='number'?error.message:'服务器处理失败'});
  }
});
server.listen(publicDemo ? 3843 : Number(process.env.PORT ?? 3841),'127.0.0.1',()=>{
  console.log('http://127.0.0.1:'+server.address().port);
  if(publicDemo) return;
  void syncSiteAnalytics();
  void syncBingAnalytics();
  void runGrokWork();
});
if(!publicDemo){
  setInterval(()=>void optimizeSales(),60000).unref();
  setInterval(()=>void syncSiteAnalytics(),3600000).unref();
  setInterval(()=>void syncBingAnalytics(),3600000).unref();
  setInterval(()=>void runGrokWork(),60000).unref();
}

