import { languages, getLanguage, setLanguage, tr, count, localError, localize } from './locale.js';
import { handoffRequirements, workflowFor } from './workflows.js';
import { adjacentMonth, assessmentFor, assessmentMonth, assessmentResult, hrDayStart, metricPoints } from './assessment.js';
import { grokPlans, leadChannels } from './workflows.js';

const icons = {
  logo:'<path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z M3 7l9 5 9-5 M12 12v10 M7.5 4.5l9 5"/>',
  office:'<path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6M9 10h.01M15 10h.01"/>',
  org:'<rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="17" width="6" height="5" rx="1"/><rect x="16" y="17" width="6" height="5" rx="1"/><path d="M12 7v5M5 17v-5h14v5"/>',
  tasks:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 12l2 2 4-5M9 17h6"/>',
  kpi:'<path d="M3 3v18h18M8 16v-4M13 16V8M18 16V5"/>',
  marketing:'<path d="M3 10v4l4 2 2 5h3l-2-6 10 3V6L7 10H3Z M7 10v6"/>',
  budget:'<path d="M4 6h15v14H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h13M19 10h-5a2 2 0 0 0 0 5h5M14 12.5h.01"/>',
  people:'<circle cx="9" cy="7" r="3"/><path d="M3 21v-3a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v3m1-17a3 3 0 0 1 0 6m1 3a5 5 0 0 1 4 5v3"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
  crm:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M6 16a3 3 0 0 1 6 0m3-7h3m-3 4h3"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', pause:'<path d="M9 5v14M15 5v14"/>',
  play:'<path d="m8 5 12 7-12 7V5Z"/>', close:'<path d="m6 6 12 12M18 6 6 18"/>',
};
const icon = name => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>';
const $ = selector => document.querySelector(selector);
const escape = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const text = escape;
const original=value=>'<bdi translate="no">'+text(value)+'</bdi>';
const yuan = value => new Intl.NumberFormat(getLanguage(),{
  style:'currency',currency:'CNY',currencyDisplay:'narrowSymbol',maximumFractionDigits:2,minimumFractionDigits:0,
}).format(value);
const localTime = value => new Intl.DateTimeFormat(getLanguage(),{timeZone:'Asia/Shanghai',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(value));
const nav=[['office','虚拟办公室'],['org','组织架构'],['tasks','任务与审批'],['crm','业务 CRM'],['kpi','绩效榜'],['marketing','手机营销'],['budget','预算与授权']];
const rooms=['经营管理','企业研究','销售与跟单','品牌营销'];
const statuses={work:'工作中',query:'查询中',talk:'沟通中',approval:'待审批',idle:'待命',fail:'异常',offline:'离线',paused:'暂停'};
const stateNames={queued:'排队中',running:'进行中',waiting_approval:'待审批',paused:'已暂停',failed:'异常',succeeded:'已完成',cancelled:'已取消'};
const taskOps={queued:[['start','开始'],['pause','暂停'],['cancel','取消']],
  running:[['complete','登记结果'],['pause','暂停'],['cancel','取消']], paused:[['resume','恢复'],['cancel','取消']],
  waiting_approval:[['approve','通过'],['reject','驳回']],failed:[['retry','重试']]};
const postOps={'待 CEO 审批':['已审批','已取消'],'已审批':['已送达手机','设备离线','授权已撤销'],
  '已送达手机':['待手机确认','账号不匹配','授权已撤销'],'待手机确认':['平台处理中','确认超时','授权已撤销'],
  '平台处理中':['结果待核验','模拟回执已登记','平台失败'],'结果待核验':['模拟回执已登记','平台失败']};

let state, view='office', orgId='hq', activeDetail, notification, refreshOrder=0;
let selectedDesk='research', enlargedOffice=false, selectedMonth='';
const ceo={id:'ceo',name:'Jack',role:'首席执行官',room:'总裁办公室'};
const org = () => state.orgs.find(o=>o.id===orgId);
const employees = (id=orgId) => state.agents.filter(a=>a.org===id);
const jobs = (id=orgId) => state.tasks.filter(t=>t.org===id);
const records = (type) => (state.crm ?? []).filter(r=>r.org===orgId && r.type===type);
const currentJobs=(agent,work)=> {
  const assigned=work.filter(task=>task.agent===agent);
  const real=assigned.filter(task=>!task.id.startsWith('demo-'));
  return real.length?real:assigned;
};
const activity = (a) => {
  const relevant=currentJobs(a.id,jobs(a.org));
  const running=relevant.find(t=>t.status==='running');
  if(state.paused || state.orgs.find(o=>o.id===a.org).status==='paused') return 'paused';
  if(Date.now()-Date.parse(a.heartbeat)>600000) return 'offline';
  if(running) return running.kind;
  if(relevant.some(t=>t.status==='waiting_approval')) return 'approval';
  if(relevant.some(t=>t.status==='failed')) return 'fail';
  if(relevant.some(t=>t.status==='paused')) return 'paused';
  return 'idle';
};
const label = (id,content,cls='button',extra='') => '<button type="button" class="'+cls+'" data-do="'+id+'" '+extra+'>'+content+'</button>';
const field = (name,title,type='text',value='',required=type!=='checkbox')=>'<label class="field">'+title+'<input name="'+name+'" type="'+type+'" value="'+text(value)+'" '+(required?'required':'')+'></label>';
const choose = (name,title,options)=>'<label class="field">'+title+'<select name="'+name+'" required>'+options.map(([v,t])=>'<option value="'+text(v)+'">'+text(t)+'</option>').join('')+'</select></label>';
const dot = status=>'<i class="dot '+status+'"></i>';
const sub = message=>'<p class="empty">'+message+'</p>';
const cardTitle=(title,description='',right='')=>'<header class="card-head"><div><h2>'+title+'</h2>'+(description?'<small>'+description+'</small>':'')+'</div>'+right+'</header>';
const heading=(title,description,buttons='')=>'<div class="heading"><div><h1>'+title+'</h1><p>'+description+'</p></div><div class="heading-actions">'+buttons+'</div></div>';
const add = (action,caption,extra='')=>label(action,icon('plus')+caption,'button primary',extra);
const isSampleAgent=a=>!/^[a-f0-9-]{36}$/.test(a.id);
const agentName=a=>isSampleAgent(a)?tr(a.name):a.name;
const agentRole=a=>isSampleAgent(a)?tr(a.role):a.role;
const agentLabel=a=>agentName(a)+' · '+agentRole(a);
const orgName=o=>['hq','eu'].includes(o.id)?tr(o.name):o.name;
const orgBusiness=o=>['hq','eu'].includes(o.id)?tr(o.business):o.business;
const orgMarket=o=>o.id==='hq'?tr('美国市场'):o.id==='eu'?tr('欧洲市场'):o.market;
const taskTitle=t=>t.standard || t.id.startsWith('demo-')?tr(t.title):t.title;
function eventText(event) {
  const task=state.tasks.find(t=>t.id===event.ref);
  if(task && event.message.startsWith(task.title+' · ')) {
    return taskTitle(task)+' · '+tr(event.message.slice(task.title.length+3));
  }
  const issued=event.message.match(/^已为 (.+) 签发筹建授权$/u);
  if(issued) return count('已为 {n} 签发筹建授权',issued[1]);
  const revoked=event.message.match(/^已撤销 (.+) 的筹建授权$/u);
  if(revoked) return count('已撤销 {n} 的筹建授权',revoked[1]);
  const officeStatus=event.message.match(/^办公室状态更新为 (active|paused|building)$/);
  if(officeStatus) return count('办公室状态更新为 {n}',tr({active:'运营',paused:'暂停',building:'筹建'}[officeStatus[1]]));
  const [action,detail]=event.message.split(' · ',2);
  if(task?.standard && detail && ['已指派','已交接'].includes(action)) {
    return tr(action)+' · '+taskTitle(task);
  }
  if(action==='已登记岗位实绩' && detail) return tr(action)+' · '+tr(detail);
  if(detail && ['已指派','已交接','已创建工位','登记 CRM 记录'].includes(action)) {
    return tr(action)+' · '+event.message.slice(action.length+3);
  }
  return event.message.split(' · ').map(tr).join(' · ');
}
function notify(message) {
  const el=$('#notice');
  el.textContent=localError(message);
  el.hidden=false;
  clearTimeout(notification);
  notification=setTimeout(()=>{el.hidden=true;},3600);
}
function officeList(){
  return '<div class="org-list">'+state.orgs.map(o=>{
    const all=employees(o.id).map(activity);
    const working=all.filter(x=>['work','query','talk'].includes(x)).length;
    const status={building:'筹建',paused:'暂停',active:'运营'}[o.status];
    const tally=(key,name)=>all.filter(x=>x===key).length+' '+tr(name);
    return label('org-select','<span class="org-symbol">'+icon(o.id==='hq'?'office':'org')+'</span><span><strong>'+original(orgName(o))+'</strong><small>'+text(tr(status))+' · '+working+' '+text(tr('工作'))+' · '+text(tally('idle','待命'))+'<br>'+text(tally('approval','待确认'))+' · '+text(tally('fail','异常'))+'</small></span><span class="org-count">'+text(count('{n} 人',all.length))+'</span>','org'+(orgId===o.id?' active':''),'data-id="'+o.id+'" aria-pressed="'+(orgId===o.id)+'"');
  }).join('')+'</div>';
}
function timeline(){
  const events=state.events.filter(e=>e.org===orgId).slice(0,4);
  return '<div class="timeline">'+(events.map(e=>'<div class="timeline-entry">'+dot('idle')+'<div>'+original(eventText(e))+'<small>'+localTime(e.at)+' · '+tr('北京时间')+'</small></div></div>').join('') || sub('暂无操作记录'))+'</div>';
}
function staffCard(agents) {
  return agents.map(a=>label('agent-view','<span class="avatar">'+a.face+'</span><span><strong>'+original(agentName(a))+'</strong><small>'+original(agentRole(a))+'</small></span>'+dot(activity(a)),'staffer','data-id="'+a.id+'" aria-label="'+text(agentLabel(a)+' · '+tr(statuses[activity(a)]))+'"')).join('');
}
function siteOptimizationPlan(agent){
  if(agent.id!=='site-seo' && agent.role!=='独立站优化师') return '';
  return '<div class="inspector-task"><h3>SEO 与 GEO 每日工作安排</h3><ul>'+
    '<li>上午按任务卡检查重点页面。核对 HTTP 状态、索引信号、规范地址和站点地图，异常附网址与证据。</li>'+
    '<li>下午交付可审核改动或上线复验。优先处理公司资质页、MOQ 冲突和棒球手套采购页。</li>'+
    '<li>收工前记录美国市场搜索表现与官网询盘。记录展现、点击和已核验询盘，数据未更新时注明最近区间。</li>'+
    '<li>周五整理 GEO 周报。复用固定英文采购问题，按平台记录有效回答、品牌提及和官网引用；无结果或接入受限时注明。</li>'+
    '<li>每月向 CEO 提交 1 份整站访客与来源月报。</li>'+
    '</ul><p>外贸总监复核，获授权的技术工程师发布并回验。</p>'+
    label('navigate','整站访客与来源','button','data-id="site-traffic"')+'</div>';
}
const sceneRooms=[
  {id:'research',name:'企业研究',contains:a=>a.room==='企业研究'},
  {id:'marketing',name:'品牌营销',contains:a=>a.room==='品牌营销'},
  {id:'sales',name:'销售与跟单',contains:a=>a.room==='销售与跟单'},
  {id:'ops',name:'经营支持',contains:a=>['finance','engineer','intel'].includes(a.id)},
  {id:'people',name:'组织与筹建',contains:a=>a.room==='经营管理' && !['finance','engineer','intel','lead'].includes(a.id)},
  {id:'ceo',name:'总裁办公室',contains:a=>a.id==='lead'},
];
function officeScene(agents){
  const seats=sceneRooms.map(room=>{
    const members=agents.filter(room.contains);
    if(room.id==='ceo' && orgId==='hq') members.unshift(ceo);
    const buttons=members.map(a=>{
      const status=a===ceo?'owner-status':activity(a);
      return label('desk-select',dot(status)+'<span>'+original(agentRole(a))+'</span>','desk-chip',
        'data-id="'+a.id+'" aria-pressed="'+(selectedDesk===a.id)+'" title="'+text(agentLabel(a))+'" aria-label="'+text(agentLabel(a)+(a===ceo?'':' · '+tr(statuses[status])))+'"');
    }).join('');
    return '<div class="room-overlay room-'+room.id+'"><h3>'+text(tr(room.name))+'</h3><div class="desk-chips">'+buttons+'</div></div>';
  }).join('');
  return '<div class="scene-window'+(enlargedOffice?' enlarged':'')+'"><div class="photo-stage">'+
    '<img src="/office-scene.png" width="1536" height="1024" alt="">'+seats+'</div></div>';
}
function deskInspector(agents){
  const a=(selectedDesk==='ceo' && orgId==='hq')?ceo:agents.find(agent=>agent.id===selectedDesk);
  if(!a) return '<section class="card inspector">'+cardTitle('工位详情')+sub('请选择一个员工工位。')+'</section>';
  const active=currentJobs(a.id,jobs().filter(t=>!['succeeded','cancelled'].includes(t.status)));
  const task=active.find(t=>t.status==='running') ?? active[0];
  const events=state.events.filter(e=>e.org===orgId && e.agent===a.id).slice(0,3);
  const status=a===ceo?'owner-status':activity(a);
  return '<section class="card inspector" id="desk-inspector" tabindex="-1"><div class="inspector-profile">'+
    '<span class="avatar">'+(a===ceo?'J':a.face)+'</span><div><h2>'+original(agentRole(a))+'</h2><p>'+original(agentName(a))+' · '+text(tr(a.room))+'</p></div></div>'+
    '<div class="inspector-content"><span class="inspector-status">'+dot(status)+text(tr(a===ceo?'真人 CEO':statuses[status]))+'</span>'+
    (a===ceo?'<p>设置岗位任务数量，查阅经营结果、独立站月报和岗位复盘。</p>'+
      label('navigate','岗位总任务卡','button','data-id="phase-cards"')+
      label('navigate','查看独立站访客月报','button','data-id="site-report"')+
      label('navigate','查阅已核对的 AI 汇报','button','data-id="grok-reports"')+
      label('navigate','查看 CEO 复盘报告','button','data-id="kpi"'):
      '<div class="inspector-task"><h3>'+text(tr('当前任务'))+'</h3><strong>'+original(task?taskTitle(task):tr('暂无任务'))+'</strong>'+
      (task?'<p>'+text(tr(task.phase))+'</p>':'')+'</div>'+siteOptimizationPlan(a)+
      (events.length?'<h3>'+text(tr('操作日志'))+'</h3><ul>'+events.map(e=>'<li>'+original(eventText(e))+'</li>').join('')+'</ul>':'')+
      '<div class="row-actions">'+(task?label('task-view',text(tr('任务详情')),'button','data-id="'+task.id+'"'):'')+
      label('agent-view','岗位流程','button','data-id="'+a.id+'"')+
      (state.phaseTaskCards?.some(card=>card.agent===a.id)?label('phase-card-view','查看总任务卡','button','data-id="'+a.id+'"'):'')+
      add('task',text(tr('指派任务')),'data-id="'+a.id+'"')+'</div>')+'</div></section>';
}
function overview() {
  const agents=employees();
  const active=jobs().filter(t=>!['succeeded','cancelled'].includes(t.status)).length;
  const pending=jobs().filter(t=>t.status==='waiting_approval').length + state.posts.filter(p=>p.org===orgId && p.status==='待 CEO 审批').length;
  const counts=[['合格企业',records('company').filter(r=>r.verified).length,'CRM 合格档案','office'],
    ['有效联系人',records('contact').filter(r=>r.verified).length,'已标记为核验通过','people'],
    ['业务询盘',records('inquiry').filter(r=>r.verified).length,'已确认业务需求','mail'],
    ['当前任务',active,count('{n} 项待 CEO 审批',pending),'tasks'],
    ['已用预算',yuan(jobs().reduce((sum,t)=>sum+t.cost,0)),count('额度 {n}',yuan(org().budget)),'budget']];
  return heading(original(orgName(org())),original(orgBusiness(org()))+' · '+original(orgMarket(org())),
      label('branch','新建分公司')+add('task','指派任务'))+
    '<div class="overview-display"><div class="metrics">'+counts.map(([title,value,detail,i])=>'<article class="metric"><div class="metric-top">'+text(tr(title))+icon(i)+'</div><strong>'+value+'</strong><small>'+text(tr(detail))+'</small></article>').join('')+'</div>'+
    '<div class="office-layout"><section class="card photo-office">'+cardTitle('2.5D 虚拟办公室','选择工位查看当前任务和状态',
      label('zoom-office',text(tr(enlargedOffice?'全景':'放大')),'button','aria-pressed="'+enlargedOffice+'"'))+
      officeScene(agents)+'<div class="legend office-legend">'+Object.entries(statuses).map(([id,name])=>'<span>'+dot(id)+text(tr(name))+'</span>').join('')+'</div></section>'+
      '<div class="right-stack">'+deskInspector(agents)+'<section class="card">'+cardTitle('我的办公室','总部与分公司')+officeList()+'</section><section class="card">'+cardTitle('最近动态','北京时间')+timeline()+'</section></div></div></div>'+
    '<section class="card staff">'+cardTitle('员工工位',agents.length+' '+tr('个岗位'),label('agent','新增岗位'))+
      (agents.length?'<div class="staff-grid">'+staffCard(agents)+'</div>':sub('配置岗位后，员工会出现在办公室。'))+'</section>';
}
function team() {
  const o=org();
  return heading('组织架构',original(orgName(o))+' · '+text(tr('负责人'))+' '+original(o.owner),label('grant','签发授权')+add('agent','新增岗位'))+
    '<div class="office-layout"><div class="board">'+rooms.map(room=>'<section class="card table-card"><h2>'+room+'</h2>'+(staffCard(employees().filter(a=>a.room===room))||sub('暂无岗位'))+'</section>').join('')+
    '</div><section class="card">'+cardTitle('组织切换',original(orgBusiness(o)),o.id==='hq'?'':label('org-state',o.status==='active'?'暂停':o.status==='building'?'启用':'恢复'))+officeList()+'</section></div>';
}
function board() {
  const lanes=[['待处理',['queued','waiting_approval']],['进行中',['running','paused','failed']],['已归档',['succeeded','cancelled']]];
  return heading('任务与审批',original(orgName(org()))+' · '+text(count('{n} 个任务',jobs().length)),add('task','指派任务'))+
    '<div class="board">'+lanes.map(([title,keys])=>{
      const list=jobs().filter(t=>keys.includes(t.status));
      return '<section class="card table-card"><h2>'+title+' <span class="tag">'+list.length+'</span></h2>'+
        (list.map(t=>label('task-view','<strong>'+original(taskTitle(t))+'</strong><span>'+stateNames[t.status]+' · '+text(t.phase)+'</span><p>'+original(agentRole(state.agents.find(a=>a.id===t.agent)))+'</p>','record','data-id="'+t.id+'"')).join('')||sub('暂无任务'))+'</section>';
    }).join('')+'</div>';
}
const crmTypes=[['company','企业','企业官网'],['contact','商务联系人','商务岗位'],['inquiry','询盘','询盘要点']];
function crm(){
  return heading('业务 CRM',original(orgName(org()))+' · '+text(tr('手动登记与证据核验')),add('crm-add','登记记录'))+
    '<div class="board">'+crmTypes.map(([type,name])=>'<section class="card table-card"><h2>'+name+'</h2>'+
      (records(type).map(r=>'<article class="record"><strong>'+original(r.name)+'</strong><p>'+original([r.identity,records('company').find(c=>c.id===r.company)?.name].filter(Boolean).join(' · '))+
      '</p><p>'+original(r.evidence)+'</p><span class="tag">'+(r.verified?'已核验':'待核验')+'</span></article>').join('')||sub('暂无'+name+'记录'))+
      '</section>').join('')+'</div>';
}
function grokWork(reportsOnly=false){
  if(orgId!=='hq') return heading('Grok 岗位协作','总部工作队列');
  const cards=(state.grokAssignments ?? []).filter(job=>!reportsOnly ||
    job.status==='reviewed' && grokPlans[job.kind]?.automatic).map(job=>{
    const plan=grokPlans[job.kind];
    if(!plan) return '';
    const agent=employees().find(item=>item.id===job.agent);
    const statuses={queued:'排队中',running:'处理中',draft:'草稿待核对',reviewed:'已核对',failed:'生成失败'};
    const company=state.crm.find(item=>item.id===job.company);
    const refs=job.ref??[company?.name,job.stats?.channel].filter(Boolean).join(' · ');
    return '<article class="record"><strong>'+text(plan.name)+' · '+text(statuses[job.status] ?? job.status)+'</strong>'+
      '<p>'+original(agent?agentRole(agent):job.agent)+' · '+original(refs)+' · '+text(localTime(job.created))+'</p>'+
      (job.task?label('task-view','查看关联任务','button','data-id="'+text(job.task)+'"'):'')+
      (job.error && !job.draft?'<p>'+original(job.error)+'</p>':'')+
      (job.draft?Object.entries({causes:'证据与发现',plan:'建议或草稿',checkpoint:'核对办法'}).map(([key,caption])=>
        '<div><strong>'+caption+'</strong><p>'+original(job.draft[key])+'</p></div>').join(''):'')+
      (job.status==='draft' && !reportsOnly?label('grok-work-review','核对并归档草稿','button','data-id="'+text(job.id)+'"'):'')+'</article>';
  }).join('');
  return heading(reportsOnly?'CEO · 已核对的 AI 汇报':'Grok 岗位协作','总部 · 草稿、依据与人工核对',
    reportsOnly || !Array.isArray(state.grokAssignments)?'':add('grok-work-add','指派 Grok 工作'))+
    (!reportsOnly?'<section class="card table-card"><p>'+(!Array.isArray(state.grokAssignments)?'请重启本地服务以启用 Grok 岗位队列。':'业务数据达到条件后，外贸周报和访客月报自动排队。渠道采集与沟通草稿可从本页指派。')+'</p>'+
      '<p>共享流程 · '+label('navigate','月度复盘','button','data-id="kpi"')+' <a href="/sales-library">话术版本与真实反馈</a></p></section>':'')+
    '<section class="card"><div class="wide-list">'+(cards||sub(reportsOnly?'暂无已核对的经营或访客汇报。':'暂无 Grok 工作记录。'))+'</div></section>';
}
function grokWorkForm(){
  const plans=Object.entries(grokPlans).filter(([,plan])=>!plan.automatic);
  const companies=records('company');
  modal('指派 Grok 工作',choose('kind','任务类型',plans.map(([kind,plan])=>[kind,plan.name]))+
    '<div id="grok-work-targets"></div>'+
    '<label class="field">公开链接或已脱敏的业务摘要<textarea name="evidence" required maxlength="900"></textarea></label>'+
    field('publicConfirmed','确认可把这段公开或脱敏摘要发送给 Grok','checkbox','on',true),
    input=>act('grok-work-enqueue',{...input,publicConfirmed:input.publicConfirmed==='on'}));
  const form=$('#modal').querySelector('form');
  const adjust=()=>{
    const kind=form.elements.kind.value;
    const optional=(name,label,options)=>choose(name,label,[['','无'],...options]).replace(' required','');
    $('#grok-work-targets').innerHTML=(kind==='acquisition'?choose('channel','渠道',leadChannels.map(c=>[c,c])):'')+
      optional('company','关联 CRM 企业',companies.map(c=>[c.id,c.name]))+
      optional('task','关联岗位任务',jobs().filter(t=>t.agent===grokPlans[kind].role).map(t=>[t.id,taskTitle(t)]));
  };
  form.elements.kind.onchange=adjust;
  adjust();
}
let trafficSelection={};
function siteTraffic(monthly=false){
  const title=monthly?'独立站访客月报':'整站访客与来源';
  const reports=(state.siteAnalytics ?? []).filter(item=>!monthly || item.closed)
    .slice().sort((first,second)=>second.month.localeCompare(first.month));
  const bingReports=(state.bingAnalytics ?? []).filter(item=>!monthly || item.closed)
    .slice().sort((first,second)=>second.month.localeCompare(first.month));
  const key=monthly?'site-report':'site-traffic';
  const months=[...new Set([...reports,...bingReports].map(item=>item.month))].sort().reverse();
  const month=months.includes(trafficSelection[key])?trafficSelection[key]:months[0];
  const selected=reports.find(item=>item.month===month);
  const bing=bingReports.find(item=>item.month===month);
  const head=heading(title,'sellgloves.com · GA4 与 Bing Webmaster Tools',
    label('navigate','返回虚拟办公室','button','data-id="office"'));
  const choice=months.length?choose('traffic-month','统计月份',months.map(item=>[item,item])):'';
  const bingPanel='<section class="card table-card"><h2>Bing 搜索表现</h2>'+
    (bing?'<p>'+text(bing.startDate+' ～ '+bing.endDate)+' · '+text(formatNumber(bing.daysReported))+' 天有数据</p>'+
      '<div class="summary"><div><small>搜索展现</small><strong>'+text(formatNumber(bing.impressions))+'</strong></div>'+
      '<div><small>搜索点击</small><strong>'+text(formatNumber(bing.clicks))+'</strong></div></div>':
      '<p>'+(state.bingAnalyticsConfigured?'尚无该月的 Bing 汇总。':'待连接 Bing Webmaster Tools。')+'</p>')+
    '<p class="muted">Bing 搜索点击和 GA4 访客数分别统计。</p></section>';
  if(!selected) return head+'<section class="card table-card">'+choice+'<p>'+
    (state.siteAnalyticsConfigured?'尚无已验证的 GA4 汇总，等待数据同步。':'待连接 GA4。Google Search Console 仅提供 Google 搜索表现。')+
    '</p></section>'+bingPanel;
  const totals=selected.totals;
  const previous=reports.find(item=>item.month===adjacentMonth(selected.month,-1) && item.closed);
  const comparisons=selected.closed && previous
    ?'<p>与前一个完整月相比，会话数 '+text(formatNumber(totals.sessions-previous.totals.sessions))+'，访客数 '+text(formatNumber(totals.totalUsers-previous.totals.totalUsers))+'。</p>':'';
  const headers=['渠道','来源／媒介','会话','会话占比','GA4 关键事件'];
  const escNumber=value=>text(formatNumber(value));
  const share=count=>totals.sessions?escNumber(Math.round(count/totals.sessions*1000)/10)+'%':'—';
  const rows=selected.sources.map(row=>'<tr><th scope="row">'+original(row.channel)+'</th><td>'+original(row.source)+
    '</td><td>'+escNumber(row.sessions)+'</td><td>'+share(row.sessions)+'</td><td>'+escNumber(row.keyEvents)+'</td></tr>').join('');
  const groups=new Map();
  for(const row of selected.sources) groups.set(row.channel,(groups.get(row.channel) ?? 0)+row.sessions);
  const top=[...groups].sort((first,second)=>second[1]-first[1])[0];
  return head+'<section class="card table-card">'+choice+
    '<p>'+text(selected.startDate+' ～ '+selected.endDate+(selected.timeZone?' · '+selected.timeZone:''))+
    ' · 最新同步 '+text(localTime(selected.updatedAt))+'</p>'+
    '<div class="summary">'+[['访客',totals.totalUsers],['会话',totals.sessions],['浏览量',totals.screenPageViews],['GA4 关键事件',totals.keyEvents]]
      .map(([name,value])=>'<div><small>'+name+'</small><strong>'+escNumber(value)+'</strong></div>').join('')+'</div>'+
    (top?'<p>会话最多的渠道为 '+original(top[0])+'，共 '+escNumber(top[1])+' 次，占 '+share(top[1])+'。</p>':'')+comparisons+
    '<p class="muted">访客数取 GA4 整站总计。渠道占比按会话计算。关键事件以 GA4 配置为准，合格询盘以 CRM 核验为准。</p>'+
    (selected.thresholded?'<p class="muted">GA4 对部分数据应用了阈值，明细可能低于整站总计。</p>':'')+
    '<div class="traffic-table"><table><thead><tr>'+headers.map(name=>'<th scope="col">'+name+'</th>').join('')+
    '</tr></thead><tbody>'+rows+'</tbody></table></div></section>'+bingPanel;
}
let phaseDay;
function phaseCardTable(card,editable=false){
  const weekdays=['周一','周二','周三','周四','周五'];
  const names=[...new Set(card.days.flatMap(day=>day.map(item=>item.name)))];
  const rows=names.map(name=>'<tr><th scope="row">'+text(name)+'</th>'+card.days.map((day,weekday)=>{
    const index=day.findIndex(item=>item.name===name);
    const item=day[index];
    if(!item) return '<td>—</td>';
    if(!editable) return '<td>'+text(formatNumber(item.count))+'</td>';
    return '<td><input type="number" name="day-'+weekday+'-'+index+'" min="0" max="'+item.max+'" step="1" required value="'+item.count+
      '" aria-label="'+text(weekdays[weekday]+' '+name)+'"></td>';
  }).join('')+'</tr>').join('');
  return '<div class="traffic-table phase-card-table"><table><thead><tr><th scope="col">执行项目</th>'+
    weekdays.map(day=>'<th scope="col">'+day+'</th>').join('')+'</tr></thead><tbody>'+rows+'</tbody></table></div>';
}
function phaseCards(){
  const cards=state.phaseTaskCards ?? [];
  return heading('CEO · 岗位总任务卡','总部 · 按北京时间工作日设定执行数量',
    label('navigate','返回虚拟办公室','button','data-id="office"'))+
    '<section class="card table-card"><p>仅修改尚未派单的工作日。0 表示当天该项不纳入考核，— 表示当天没有这个任务项。</p></section>'+
    '<section class="card"><div class="wide-list">'+(cards.map(card=>{
      const agent=employees('hq').find(item=>item.id===card.agent);
      return '<details class="record"><summary>'+original(agentLabel(agent))+'</summary><p>下次派单采用的日期 '+text(card.effective)+'</p>'+
        phaseCardTable(card)+label('phase-card-edit','修改执行数量','button','data-id="'+text(card.agent)+'"')+'</details>';
    }).join('')||sub('暂无岗位任务卡。'))+'</div></section>';
}
function phaseCardDialog(agentId,editable){
  const card=state.phaseTaskCards?.find(item=>item.agent===agentId);
  const agent=employees('hq').find(item=>item.id===agentId);
  if(!card || !agent) return;
  activeDetail=null;
  modal(agentLabel(agent)+' · 总任务卡','<p>生效日期 '+text(card.effective)+'</p>'+phaseCardTable(card,editable)+
    (editable?'<p class="muted">0 表示当天不考核。自动复核项每天最多执行一次。</p>':''),
    editable?input=>act('phase-card-update',{org:'hq',agent:agentId,effective:card.effective,revision:card.revision,
      counts:card.days.map((day,weekday)=>day.map((_,index)=>input['day-'+weekday+'-'+index]))}):null,
    true,undefined,'保存数量');
}
function phasePerformance(){
  if(orgId!=='hq' || !state.phaseOne) return '';
  const days=state.phaseOne.days;
  const day=days.find(item=>item.day===phaseDay) ?? days.at(-1);
  const title=cardTitle('第一阶段日考核','北京时间周一至周五自动派单。所有任务达标得 100 分，任一项未达标，关账后当天记 0 分。');
  if(!day) return '<section class="card">'+title+'<p>等待首个计划工作日。</p></section>';
  const choices=days.slice().reverse().map(item=>'<option '+(item===day?'selected':'')+'>'+text(item.day)+'</option>').join('');
  const cards=day.jobs.map(job=>{
    const agent=employees().find(item=>item.id===job.agent);
    const hrWaiting=job.agent==='hr' && !day.closed && Date.now()<hrDayStart(day.day);
    const score=!job.targets.some(target=>target.count>0)?'当天不考核':
      hrWaiting?'北京时间 10:30 开始':job.score===undefined?'进行中':count('{n} 分',formatNumber(job.score));
    const rows=job.targets.map((metric,i)=>{
      const reportable=metric.count>0 && !day.closed && !state.paused && !['lead','engineer','finance'].includes(job.agent) &&
        (job.agent!=='hr' || !hrWaiting && i>0 && (!job.targets[i-1].count || job.targets[i-1].receipts.length>0));
      return '<li>'+text(metric.name)+' · '+text(formatNumber(metric.receipts.length))+' / '+text(formatNumber(metric.count))+
        (reportable?' '+label('phase-evidence','登记真实成果','button','data-id="'+text(job.agent)+'" data-metric="'+i+'" data-day="'+text(day.day)+'"'):'')+
        (metric.receipts.length?'<details><summary>成果凭证</summary><ul>'+metric.receipts.map(receipt=>
          '<li>'+original(receipt.ref)+' · '+original(receipt.evidence)+'</li>').join('')+'</ul></details>':'')+'</li>';
    }).join('');
    return '<details class="record"><summary>'+original(agentLabel(agent))+' · '+text(score)+'</summary>'+
      (job.superseded?.length?'<p>新业务凭证已入账，原无样本结论已保留，请重新抽检并核对异常。</p>':'')+'<ul>'+rows+'</ul></details>';
  }).join('');
  return '<section class="card">'+title+'<label class="field">考核日期<select id="phase-day">'+choices+'</select></label>'+
    '<p class="muted">外部任务等待真实成果凭证。开发信汇总只计实际发送，社媒汇总只计实际发布。需跟单、筹建或手机发布时，按实际到期队列执行。</p><div class="wide-list">'+cards+'</div></section>';
}
function phaseEvidence(agent,day,metric){
  const hr=agent==='hr';
  const result=hr?choose('outcome','复核结果',metric===1?[['sampled','已抽检真实凭证'],['no-samples','当天无业务凭证']]:
    [['handoff','异常已交给责任人'],['no-issues','核对后无异常']]):'';
  const reference=hr?'抽检或交接记录编号':(['customs','research'].includes(agent) || agent==='sales' && metric===0
    ?'企业官网域名，每行一家':'真实成果编号，每行一条');
  modal(hr?'登记 HR 复核结果':'登记真实成果',result+'<label class="field">'+reference+'<textarea name="refs" required maxlength="12000" rows="8"></textarea></label>'+
    '<label class="field">核验依据或回执来源<textarea name="evidence" required maxlength="500"></textarea></label>',
    input=>act('phase-receipts',{agent,day,metric,...input}));
}
function performance() {
  const current=assessmentMonth();
  const phaseMonths=orgId==='hq'?state.phaseOne?.days.map(day=>day.day.slice(0,7)) ?? []:[];
  const months=[...new Set([current,...phaseMonths,...state.assessments.filter(a=>a.org===orgId).map(a=>a.month)])].sort().reverse();
  const monthKey=months.includes(selectedMonth)?selectedMonth:current;
  const monthOptions=months.map(key=>'<option value="'+key+'" '+(key===monthKey?'selected':'')+'>'+key+'</option>').join('');
  const ranked=employees().map(a=>({a,...assessmentResult(a,state.assessments,monthKey,state.phaseOne)}))
    .sort((a,b)=>(b.score??-1)-(a.score??-1));
  return heading('岗位绩效',original(orgName(org()))+' · 北京时间',
    '<label class="field">考核月份<select id="assessment-month">'+monthOptions+'</select></label>')+
    phasePerformance()+reviewInbox(monthKey)+
    '<section class="card">'+cardTitle('岗位考核','实绩须附证据，全部指标录齐后计算总分')+'<div class="wide-list">'+
    (ranked.map(({a,metrics,score,signature,needsReview,phaseOne})=>{
      const formattedScore=score===null?tr('暂无评分'):count('{n} 分',formatNumber(score));
      const rows=metrics.map(({metric,record},index)=>{
        const metricName=a.kpi===metric.key?original(metric.key):text(tr(metric.key));
        return '<div class="assessment-row"><div><strong>'+metricName+'</strong><p>'+
          text(tr('目标值'))+' '+text(metricValue(metric,metric.target,true))+' · '+text(tr('权重'))+' '+text(formatNumber(metric.weight))+'%</p>'+
          (record?'<p>'+text(tr('实际值'))+' '+text(metricValue(metric,record.actual))+' · '+text(count('{n} 分',formatNumber(metricPoints(metric,record.actual))))+'</p><p>'+original(record.evidence)+'</p>':
            '<p>'+text(tr('待登记实绩'))+'</p>')+'</div>'+
          (monthKey===current && !phaseOne?label('assessment-edit','登记实绩','button','data-id="'+a.id+'" data-metric="'+index+'"'):'')+'</div>';
      }).join('');
      const review=state.reviews.find(item=>item.agent===a.id && item.org===orgId && item.month===monthKey && item.signature===signature);
      const previous=state.reviews.filter(item=>item.agent===a.id && item.org===orgId && item.nextMonth===monthKey && item.submittedAt)
        .sort((first,second)=>second.submittedAt.localeCompare(first.submittedAt))[0];
      return '<article class="record"><div class="assessment-row"><strong>'+original(agentLabel(a))+'</strong><span>'+text(formattedScore)+'</span></div>'+
        (needsReview?'<div class="row-actions"><span class="tag">'+text(tr(review?.submittedAt?'复盘已提交给 CEO':'低于 90 分，须复盘'))+'</span>'+
          (review?.submittedAt?label('review-view','查看复盘','button','data-id="'+review.id+'"'):
            label('review-open','填写月度复盘','button','data-id="'+a.id+'" data-month="'+monthKey+'"'))+'</div>':'')+
        (previous?'<div class="row-actions">'+label('review-view','查看上月改进计划','button','data-id="'+previous.id+'"')+'</div>':'')+
        (rows||'<p>'+text(tr('暂无考核指标'))+'</p>')+'</article>';
    }).join('')||sub('暂无岗位'))+'</div></section>';
}
function reviewInbox(month){
  const reports=state.reviews.filter(review=>review.month===month && review.submittedAt &&
    (orgId==='hq'||review.org===orgId)).sort((a,b)=>Number(Boolean(a.acknowledgedAt))-Number(Boolean(b.acknowledgedAt)));
  return '<section class="card review-inbox">'+cardTitle('CEO 复盘报告')+'<div class="wide-list">'+
    (reports.length?reports.map(review=>{
      const member=state.agents.find(agent=>agent.id===review.agent);
      return label('review-view',original(agentLabel(member))+' · '+text(count('{n} 分',formatNumber(review.score)))+
        '<small>'+text(tr(review.acknowledgedAt?'CEO 已阅复盘':'待 CEO 查阅'))+'</small>','record','data-id="'+review.id+'"');
    }).join(''):sub('本月暂无已提交复盘。'))+'</div></section>';
}
const formatNumber=value=>new Intl.NumberFormat(getLanguage(),{maximumFractionDigits:2}).format(value);
function metricValue(metric,value,target=false){
  if(metric.kind==='check') return tr(value?'通过':'未通过');
  if(metric.kind==='count') return formatNumber(value);
  const percent=new Intl.NumberFormat(getLanguage(),{style:'percent',maximumFractionDigits:2}).format(value/100);
  return target && metric.kind==='ceiling'?'≤ '+percent:percent;
}
function assessmentPreview(agent){
  if(!agent) return '';
  const metrics=assessmentFor(agent);
  if(!metrics.length) return '';
  return '<section class="inspector-task"><h3>岗位考核</h3><ul>'+metrics.map(metric=>
    '<li>'+original(agent.kpi===metric.key?metric.key:tr(metric.key))+' · '+
    text(metricValue(metric,metric.target,true))+' · '+text(formatNumber(metric.weight))+'%</li>').join('')+'</ul></section>';
}
function marketing(){
  const posts=state.posts.filter(p=>p.org===orgId);
  return heading('手机营销',original(orgName(org()))+' · '+text(tr('模拟设备、审批和平台回执')),add('post','新建发布单'))+
    '<section class="card">'+cardTitle('发布排期','仅在本地推进演示状态')+'<div class="wide-list">'+(posts.map(p=>'<div class="record"><strong>'+original(p.asset)+'</strong><p>'+
    original(p.device+' · '+p.account)+' · '+text(localTime(p.scheduled))+' · 北京时间</p><p>'+text(p.status+(p.receipt?' · '+p.receipt:''))+'</p><div class="row-actions">'+
    (postOps[p.status]??[]).map(status=>label('post-step',status,'button','data-id="'+p.id+'" data-status="'+status+'"')).join('')+'</div></div>').join('')||sub('没有演示发布单。'))+'</div></section>';
}
function budget() {
  const claimed=state.orgs.filter(o=>o.id!=='hq').reduce((sum,o)=>sum+o.budget,0);
  return heading('预算与授权','管理分公司筹建范围和预算额度',add('grant','签发授权'))+
    '<div class="metrics"><article class="metric">总部预算<strong>'+yuan(state.orgs[0].budget)+'</strong></article><article class="metric">分公司已分配<strong>'+yuan(claimed)+'</strong></article><article class="metric">可分配余额<strong>'+yuan(state.orgs[0].budget-claimed)+'</strong></article></div>'+
    '<section class="card">'+cardTitle('筹建授权','有效授权可在新建分公司时选择')+'<div class="wide-list">'+(state.grants.map(g=>{
      const invalid=g.revoked || Date.parse(g.expires)<=Date.now();
      return '<div class="record"><strong>'+original(g.owner+' · '+g.market)+'</strong><p>'+text(count('{n} 次',g.used+'/'+g.limit))+' · '+text(count('{n} 个岗位/办公室',g.slots))+' · '+yuan(g.reserved)+' / '+yuan(g.budget)+' · '+text(tr('到期')+' '+localTime(g.expires))+' · 北京时间</p>'+
        (invalid?'<span class="tag">'+(g.revoked?'已撤销':'已过期')+'</span>':'<div class="row-actions">'+label('revoke','撤销授权','button danger','data-id="'+g.id+'"')+'</div>')+'</div>';
    }).join('')||sub('尚未签发筹建授权。'))+'</div></section>';
}
function render(){
  const oldPan=$('.scene-window')?.scrollLeft ?? 0;
  $('#navigation').innerHTML=nav.map(([id,name])=>label('navigate',icon(id)+'<span>'+name+'</span>','nav','data-id="'+id+'" aria-label="'+name+'"'+(view===id?' aria-current="page"':''))).join('');
  $('#crumb').textContent=nav.find(([id])=>view===id)?.[1] ?? (view==='phase-cards'?'岗位总任务卡':'虚拟办公室');
  $('#global').innerHTML=icon(state.paused?'play':'pause');
  $('#global').hidden=state.publicDemo;
  $('#global').title=state.paused?'恢复全局执行':'暂停全局执行';
  $('#global').setAttribute('aria-label',$('#global').title);
  const demoNotice=state.publicDemo?'<p class="tag">公开演示 · Public demo · Read only</p>':'';
  $('#content').innerHTML=demoNotice+{office:overview,org:team,tasks:board,crm,kpi:performance,marketing,budget,
    'site-traffic':siteTraffic,'site-report':()=>siteTraffic(true),'grok-work':grokWork,'grok-reports':()=>grokWork(true),
    'phase-cards':phaseCards}[view]();
  const trafficPicker=$('select[name="traffic-month"]');
  if(trafficPicker){
    const selected=trafficSelection[view];
    if([...trafficPicker.options].some(option=>option.value===selected)) trafficPicker.value=selected;
    trafficPicker.onchange=()=>{trafficSelection[view]=trafficPicker.value;render();};
  }
  localize($('.sidebar'));
  localize($('.top'));
  localize($('#content'));
  const monthPicker=$('#assessment-month');
  const phasePicker=$('#phase-day');
  if(phasePicker) phasePicker.onchange=()=>{phaseDay=phasePicker.value;render();};
  if(monthPicker) monthPicker.onchange=()=>{selectedMonth=monthPicker.value;render();};
  const stage=$('.scene-window');
  if(stage) stage.scrollLeft=oldPan;
}

function modal(title,body,save,displayTitle=false,afterSave,saveLabel='保存'){
  const dialog=$('#modal');
  $('#modal-content').innerHTML='<header class="dialog-head"><h2>'+(displayTitle?original(title):text(title))+'</h2><button type="button" class="square" data-do="close" aria-label="关闭">'+icon('close')+'</button></header><div class="dialog-body">'+
    (save?'<form novalidate>'+body+'<p class="form-error" role="alert"></p><div><button type="submit" class="button primary">'+text(saveLabel)+'</button></div></form>':body)+'</div>';
  localize($('#modal-content'));
  if(!dialog.open) dialog.showModal();
  if(save) dialog.querySelector('form').onsubmit=async event=>{
    event.preventDefault();
    const form=event.currentTarget, submit=form.querySelector('[type=submit]');
    const errorMessage=form.querySelector('.form-error');
    const invalid=form.querySelector('input:invalid, select:invalid, textarea:invalid');
    if(invalid){
      const description=invalid.labels?.[0]?.firstChild?.textContent.trim() || invalid.name;
      errorMessage.textContent=count('请检查字段：{n}',description);
      invalid.focus();
      return;
    }
    submit.disabled=true;
    try {
      const input=Object.fromEntries(new FormData(form));
      for(const control of form.querySelectorAll('input[type=number]')) input[control.name]=control.valueAsNumber;
      await save(input);
      if(afterSave) afterSave();
      else dialog.close();
      notify('已保存');
    } catch(error) {
      errorMessage.textContent=localError(error.message);
    } finally {submit.disabled=false;}
  };
}
async function act(action,params={}){
  refreshOrder++;
  const response=await fetch('/api/actions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,org:orgId,...params})});
  const value=await response.json();
  if(!response.ok) throw new Error(value.error);
  refreshOrder++;
  state=value;
  render();
}
function taskForm(agent){
  const people=employees();
  if(!people.length) return notify('请先为该办公室配置岗位');
  activeDetail=null;
  const ordered=agent?[agent,...people.filter(a=>a.id!==agent.id)]:people;
  const matches=ordered.flatMap(a=>{
    const template=workflowFor(a.id);
    return template?[[a.id,template.steps.at(-1)]]:[];
  });
  modal('指派任务',(matches.length?choose('deliverable','按交付物匹配岗位',[['manual','手动选择'],...matches]):'')+
    choose('agent','分配员工',ordered.map(a=>[a.id,agentLabel(a)]))+field('preset','使用岗位标准任务','checkbox','on')+
    '<div id="task-title-input"></div>'+
    choose('kind','执行类型',[['work','工作'],['query','查询']])+field('approval','提交 CEO 审核','checkbox')+
    '<div id="task-workflow-preview"></div>',input=>act('task',input));
  const form=$('#modal').querySelector('form');
  form.elements.preset.checked=Boolean(workflowFor(form.elements.agent.value));
  let approvalRequested=false;
  form.elements.approval.onchange=()=>{approvalRequested=form.elements.approval.checked;};
  const update=()=>{
    const template=workflowFor(form.elements.agent.value);
    const standard=form.elements.preset;
    standard.disabled=!template;
    if(!template) standard.checked=false;
    const titleInput=$('#task-title-input');
    const suppliedTitle=form.elements.title?.value ?? '';
    titleInput.innerHTML=field('title',standard.checked?'任务范围（选填）':'任务名称','text',suppliedTitle,!standard.checked);
    localize(titleInput);
    const approval=form.elements.approval;
    approval.checked=Boolean(template?.approval || approvalRequested);
    approval.disabled=Boolean(template?.approval);
    const preview=$('#task-workflow-preview');
    preview.innerHTML=(template?workflowSummary({...template,requirement:handoffRequirements[form.elements.agent.value]}):'')+
      assessmentPreview(people.find(a=>a.id===form.elements.agent.value));
    localize(preview);
  };
  const deliverable=form.elements.deliverable;
  form.elements.agent.onchange=()=>{
    if(deliverable) deliverable.value='manual';
    form.elements.preset.checked=Boolean(workflowFor(form.elements.agent.value));
    update();
  };
  form.elements.preset.onchange=update;
  if(deliverable) deliverable.onchange=()=>{
    if(deliverable.value!=='manual'){
      form.elements.agent.value=deliverable.value;
      form.elements.preset.checked=true;
    }
    update();
  };
  update();
}
function roleForm(){
  activeDetail=null;
  modal('新增岗位',field('role','岗位名称')+field('name','员工显示名称')+choose('room','所属部门',rooms.map(room=>[room,room]))+
    field('duty','岗位职责')+field('kpi','KPI 名称')+field('target','月目标次数','number',10)+field('budget','分配预算（¥）','number',0)+
    (org().grant?field('delegated','用该分公司的筹建授权演练','checkbox'):''),input=>act('agent',input));
}
function crmForm(){
  activeDetail=null;
  const companies=records('company');
  const available=companies.length?crmTypes:crmTypes.slice(0,1);
  modal('登记 CRM 记录',choose('type','记录类型',available.map(([id,name])=>[id,name]))+field('name','名称')+
    '<div id="crm-fields"></div>'+field('evidence','来源或核验依据')+field('verified','已核验通过','checkbox'),input=>act('crm',input));
  const form=$('#modal').querySelector('form');
  const update=()=>{
    const type=form.elements.type.value;
    const description=available.find(([id])=>id===type)[2];
    const fields=$('#crm-fields');
    const sources=['Facebook','WhatsApp','Instagram','LinkedIn','海关数据','展会信息','Google 地图'];
    fields.innerHTML=(type==='company'?choose('channel','首次获客渠道',[['','未归因'],...sources.map(source=>[source,source])]).replace(' required',''):
      choose('company','关联企业',companies.map(c=>[c.id,c.name])))+field('identity',description,type==='company'?'url':'text');
    localize(fields);
  };
  form.elements.type.onchange=update;
  update();
}
function branchForm(){
  activeDetail=null;
  const grants=state.grants.filter(g=>!g.revoked && Date.parse(g.expires)>Date.now() && g.used<g.limit);
  modal('新建分公司',field('name','分公司名称')+field('business','主营业务')+field('market','目标市场')+
    '<label class="field">CEO 自建时的负责人<input name="owner" value="Jack"></label>'+field('budget','预算额度（¥）','number',0)+
    choose('grant','筹建方式',[['none','CEO 自建'],...grants.map(g=>[g.id,g.owner+' · '+g.market])]),input=>act('branch',{...input,grant:input.grant==='none'?'':input.grant}));
  $('#modal').querySelector('[name=grant]').onchange=event=>{
    const grant=grants.find(g=>g.id===event.target.value);
    if(grant){
      const form=event.target.form;
      form.elements.market.value=grant.market;
      form.elements.owner.value=grant.owner;
    }
  };
}
function grantForm(){
  activeDetail=null;
  modal('签发筹建授权','<p class="muted">本地演练授权的有效期为 24 小时。</p>'+field('owner','筹建负责人')+field('market','适用市场')+
    field('limit','最多可建分公司','number',1)+field('slots','每家公司岗位上限','number',4)+field('budget','累计预算上限（¥）','number',300),
    input=>act('grant',input));
}
function postForm(){
  activeDetail=null;
  modal('创建演示发布单','<p class="muted">使用北京时间。演示发布单只在本地流转。</p>'+
    field('asset','素材名称与版本')+field('account','演示企业账号')+field('device','演示工作手机')+field('key','唯一发送键','text','demo-'+Date.now())+
    field('scheduled','计划时间（北京时间）','datetime-local',new Date(Date.now()+8*3600000).toISOString().slice(0,16)),
    input=>act('post',{...input,scheduled:input.scheduled+':00+08:00'}));
}
function workflowSummary(workflow){
  const recipient=employees().find(a=>a.id===workflow.handoff);
  const steps=workflow.steps.map((step,index)=>{
    const result=workflow.results?.[index];
    return '<li>'+text(step)+(result?'<p>'+original(result.evidence)+'</p>':'')+'</li>';
  });
  return '<section class="inspector-task"><h3>岗位流程</h3><ol>'+steps.join('')+'</ol>'+
    '<p>交接对象 · '+original(recipient?agentLabel(recipient):'CEO')+'</p>'+
    (recipient && workflow.requirement?'<p>交接条件 · '+text(workflow.requirement)+'</p>':'')+
    (workflow.approval?'<p>开工前需 CEO 审核</p>':'')+'</section>';
}
function assessmentForm(agentId,index){
  const agent=employees().find(a=>a.id===agentId);
  const metric=agent && assessmentFor(agent)[index];
  if(!metric) return;
  activeDetail=null;
  const month=assessmentMonth();
  const record=state.assessments.find(item=>item.org===orgId && item.agent===agentId && item.month===month && item.metric===metric.key);
  const actualInput=metric.kind==='check'?choose('actual','实际值',[['','请选择'],['1','通过'],['0','未通过']]):
    field('actual','实际值','number',record?.actual ?? '');
  modal('登记实绩','<p>'+original(agentLabel(agent))+' · '+original(tr(metric.key))+'</p>'+
    '<p>目标值 · '+text(metricValue(metric,metric.target,true))+'</p>'+actualInput+
    (['rate','ceiling'].includes(metric.kind)?'<p class="muted">百分比按 0–100 输入。</p>':'')+
    field('evidence','来源或核验依据','text',record?.evidence ?? ''),
    input=>act('assessment',{agent:agentId,month,metric:metric.key,actual:Number(input.actual),evidence:input.evidence}));
  const input=$('#modal').querySelector('[name=actual]');
  if(metric.kind==='check'){
    if(record) input.value=String(record.actual);
  } else {
    input.min='0';
    input.step=metric.kind==='count'?'1':'any';
    if(metric.kind!=='count') input.max='100';
  }
}
const reviewFields=[['causes','未达成因素'],['plan','下月达成计划'],['checkpoint','成长检查点']];
function reviewForm(agentId,month){
  const agent=employees().find(item=>item.id===agentId);
  if(!agent) return;
  const {needsReview,score,signature,metrics}=assessmentResult(agent,state.assessments,month,state.phaseOne);
  if(!needsReview) return notify('考核已更新，请重新打开复盘');
  const review=state.reviews.find(item=>item.agent===agentId && item.org===orgId && item.month===month && item.signature===signature);
  if(review?.submittedAt) return reviewDetail(review.id);
  activeDetail=null;
  const context={agent:agentId,org:orgId,month,signature};
  const gap=metrics.filter(({metric,record})=>metricPoints(metric,record.actual)<metric.weight);
  modal('月度自我复盘','<p>'+original(agentLabel(agent))+' · '+text(month)+' · '+text(count('{n} 分',formatNumber(score)))+'</p>'+
    '<h3>未达成指标</h3><ul>'+gap.map(({metric,record})=>'<li>'+original(agent.kpi===metric.key?metric.key:tr(metric.key))+
      ' · '+text(tr('实际值'))+' '+text(metricValue(metric,record.actual))+' / '+text(tr('目标值'))+' '+text(metricValue(metric,metric.target,true))+'</li>').join('')+'</ul>'+
    '<p class="muted">核实未达成原因，再填写下月目标、行动、每周节点和改进证据。</p>'+
    (state.grokEnabled?'<div>'+label('review-grok','请 Grok 起草','button','data-id="'+agentId+'"')+'</div><p class="muted">Grok 仅使用汇总考核数值。请核实草稿中的原因假设。</p>':
      '<p class="muted">Grok 尚未配置</p>')+
    reviewFields.map(([key,caption])=>'<label class="field">'+caption+'<textarea name="'+key+'" required maxlength="1500">'+text(review?.grokDraft?.[key])+'</textarea></label>').join(''),
    input=>act('review-submit',{...context,...input}),false,undefined,'提交复盘给 CEO');
  const form=$('#modal').querySelector('form');
  const grok=form.querySelector('[data-do="review-grok"]');
  if(grok){
    grok.onclick=async()=>{
      grok.disabled=true;
      try{
        await act('review-grok',{...context,locale:getLanguage()});
        const saved=state.reviews.find(item=>item.agent===agentId && item.org===context.org && item.month===month && item.signature===signature);
        for(const [key] of reviewFields){
          if(!form.elements[key].value.trim()) form.elements[key].value=saved?.grokDraft?.[key] ?? '';
        }
        notify('Grok 已起草复盘');
      }catch(error){
        form.querySelector('.form-error').textContent=localError(error.message);
      }finally{grok.disabled=false;}
    };
  }
}
function reviewDetail(id){
  const review=state.reviews.find(item=>item.id===id);
  if(!review?.submittedAt) return;
  const agent=state.agents.find(item=>item.id===review.agent);
  activeDetail=null;
  modal('月度自我复盘','<p>'+original(agentLabel(agent))+' · '+text(review.month)+' · '+text(count('{n} 分',formatNumber(review.score)))+'</p>'+
    '<p>改进计划月份 · '+text(review.nextMonth)+'</p>'+
    reviewFields.map(([key,caption])=>'<section class="inspector-task"><h3>'+caption+'</h3><p class="review-text">'+original(review[key])+'</p></section>').join('')+
    '<p>'+text(tr(review.acknowledgedAt?'CEO 已阅复盘':'待 CEO 查阅'))+' · '+text(localTime(review.acknowledgedAt ?? review.submittedAt))+'</p>'+
    (review.acknowledgedAt?'':'<div>'+label('review-ack','标记 CEO 已阅','button','data-id="'+id+'"')+'</div>'));
}
function agentDetail(id){
  const a=state.agents.find(item=>item.id===id);
  if(!a) return;
  activeDetail={type:'agent',id};
  const relevant=jobs(a.org).filter(t=>t.agent===id);
  const events=state.events.filter(e=>e.agent===id).slice(0,5);
  modal(agentLabel(a),'<p class="muted">'+text(a.room)+' · '+statuses[activity(a)]+(a.duty?' · '+original(isSampleAgent(a)?tr(a.duty):a.duty):'')+'</p>'+
    '<div class="summary"><div><small>演示心跳（北京时间）</small>'+localTime(a.heartbeat)+'</div><div><small>岗位预算</small>'+yuan(a.budget)+'</div></div>'+
    (workflowFor(id)?workflowSummary({...workflowFor(id),requirement:handoffRequirements[id]}):'')+
    (Object.values(grokPlans).some(plan=>plan.role===id) || a.role==='独立站优化师'
      ?label('navigate','查看 Grok 岗位协作','button','data-id="grok-work"'):'')+
    siteOptimizationPlan(a)+
    (id==='sales'&&!state.publicDemo?'<p><a class="button primary" href="/sales-library">开发信与沟通词库</a></p>':'')+
    assessmentPreview(a)+
    '<h3>任务和阶段</h3>'+(relevant.slice(0,5).map(t=>label('task-view',original(taskTitle(t))+' · '+text(t.phase),'record','data-id="'+t.id+'"')).join('')||'<p class="muted">待命。暂无指派任务。</p>')+
    (a.id==='mobile'?label('navigate','查看手机营销','button','data-id="marketing"'):'')+'<h3>操作日志</h3>'+
    (events.length?'<ul>'+events.map(e=>'<li>'+original(eventText(e))+' · '+localTime(e.at)+'</li>').join('')+'</ul>':'<p class="muted">暂无日志</p>')+
    '<div>'+add('task','指派任务','data-id="'+a.id+'"')+'</div>',null,true);
}
function roleExecutionForm(id,finish){
  const task=state.tasks.find(item=>item.id===id);
  if(!task) return;
  const saved=task.input ?? {};
  const company=['research','contacts'].includes(task.agent);
  const contact=task.agent==='contacts' || task.agent==='sales' && !saved.contactList?.length;
  const first=saved.contactList?.[0] ?? {};
  const fields=(company || !saved.companyName?field('companyName','企业名称','text',saved.companyName ?? '',true):'')+
    (company?field('companyUrl','企业官网','url',saved.companyUrl ?? '',true):'')+
    (contact?[
      ['contactName','商务联系人或部门',first.name],
      ['contactTitle','商务岗位',first.title],
      ['contactChannel','公开渠道',first.channel],
      ['contactValue','公开渠道地址',first.value],
      ['contactSource','来源网址',first.source],
    ].map(([key,name,value])=>field(key,name,'text',value ?? '',false)).join(''):'')+
    (task.agent==='sales'?choose('intentLevel','已观察到的客户意向',[['unknown','未知'],['low','低'],['medium','中'],['high','高']])+
      field('intentEvidence','客户意向依据（没有依据则记为未知）','text',saved.intentEvidence ?? '',false):'')+
    (task.agent==='follow'&&!saved.crmNote?field('crmNote','跟进记录','text','',true):'');
  const run=input=>act('execute',{id,finish,input});
  if(!fields) return run({}).then(()=>taskDetail(id));
  modal(finish?'执行并完成':'最小执行',fields,values=>{
    const {contactName,contactTitle,contactChannel,contactValue,contactSource,...input}=values;
    if([contactName,contactTitle,contactChannel,contactValue,contactSource].some(Boolean))
      input.contactList=[{name:contactName,title:contactTitle,channel:contactChannel,value:contactValue,source:contactSource}];
    return run(input);
  },false,()=>taskDetail(id),'执行');
  const intent=$('#modal').querySelector('[name="intentLevel"]');
  if(intent) intent.value=saved.intentLevel || 'unknown';
}
function taskDetail(id){
  const t=state.tasks.find(item=>item.id===id);
  if(!t) return;
  activeDetail={type:'task',id};
  const workflow=t.workflow;
  const next=workflow?.results.length;
  const pendingStep=t.status==='running' && workflow && next<workflow.steps.length;
  const actions=(taskOps[t.status]??[]).filter(([op])=>op!=='complete'||!pendingStep);
  const waveExecute=!state.publicDemo && ['research','contacts','sales','follow'].includes(t.agent) && t.status==='running';
  modal(taskTitle(t),'<p class="muted">'+stateNames[t.status]+' · '+text(t.phase)+'</p>'+
    '<div class="summary"><div><small>执行员工</small>'+original(agentLabel(state.agents.find(a=>a.id===t.agent)))+'</div><div><small>演示任务费用</small>'+yuan(t.cost)+'</div></div>'+
    (t.decision?'<p>审批记录 · '+original(t.decision.by)+' · '+localTime(t.decision.at)+'</p>':'')+
    (t.evidence?'<p>任务结果 · '+original(t.evidence)+'</p>':'')+
    (t.output?'<pre class="muted" style="white-space:pre-wrap;max-height:12rem;overflow:auto">'+text(JSON.stringify(t.output,null,2))+'</pre>':'')+
    (t.brief?'<p>任务范围 · '+original(t.brief)+'</p>':'')+
    (t.input?'<p class="muted">输入 · '+text(JSON.stringify(t.input))+'</p>':'')+
    (workflow?workflowSummary(workflow):'')+
    '<div class="row-actions">'+actions.map(([op,name])=>label('transition',name,'button','data-id="'+t.id+'" data-op="'+op+'"')).join('')+
    (waveExecute?label('execute','最小执行','button','data-id="'+t.id+'"')+label('execute-finish','执行并完成','button primary','data-id="'+t.id+'"'):'')+
    (pendingStep?label('workflow-step','登记步骤成果','button','data-id="'+t.id+'"'):'')+
    ((state.grokAssignments ?? []).some(job=>job.task===t.id)?label('navigate','查看 Grok 协作记录','button','data-id="grok-work"'):'')+
    (t.sourceTask?label('task-view','查看上游成果','button','data-id="'+t.sourceTask+'"'):'')+
    (t.handoffTask?label('task-view','查看下游任务','button','data-id="'+t.handoffTask+'"'):
      t.status==='succeeded' && workflow?.handoff && workflow.handoff!=='ceo'?label('workflow-handoff','创建交接任务','button','data-id="'+t.id+'"'):'')+'</div>',null,true);
}
async function refresh(){
  const request=++refreshOrder;
  const response=await fetch('/api/state');
  if(!response.ok) throw new Error('总部连接失败');
  const data=await response.json();
  if(request!==refreshOrder) return;
  state=data;
  render();
  if($('#modal').open && activeDetail){
    if(activeDetail.type==='task') taskDetail(activeDetail.id);
    else agentDetail(activeDetail.id);
  }
}
const health=(online,caption)=>{
  const el=$('#connection');
  el.textContent=caption;
  el.classList.toggle('off',!online);
  localize($('.top'));
};
document.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon);});
const languageControl=$('#language');
languageControl.innerHTML=Object.entries(languages).map(([code,name])=>'<option value="'+code+'" lang="'+code+'">'+name+'</option>').join('');
languageControl.value=getLanguage();
function applyLanguage(code){
  setLanguage(code);
  document.title='TRADE HQ · '+tr('虚拟总部');
  languageControl.setAttribute('aria-label',tr('语言'));
  languageControl.title=tr('语言');
  $('#notice').hidden=true;
}
languageControl.onchange=()=>{
  applyLanguage(languageControl.value);
  if(state) render(); else localize(document.body);
};
applyLanguage(getLanguage());
localize(document.body);
$('#modal').addEventListener('close',()=>{activeDetail=null;});
$('#global').onclick=()=>{
  activeDetail=null;
  modal(state.paused?'恢复全局执行':'暂停全局执行','<p class="muted">此操作应用于所有本地演示办公室。</p>',()=>act('global'));
};
document.addEventListener('click',async event=>{
  const control=event.target.closest('[data-do]');
  if(!control || !state) return;
  const {do:action,id,op,status}=control.dataset;
  try {
    switch(action){
      case 'navigate': view=id; $('#modal').close(); render(); break;
      case 'org-select':
        orgId=id;
        selectedDesk=employees()[0]?.id ?? '';
        render();
        break;
      case 'desk-select': {
        selectedDesk=id;
        render();
        document.querySelector('.desk-chip[aria-pressed="true"]')?.focus({preventScroll:true});
        if(matchMedia('(max-width: 700px)').matches) $('#desk-inspector')?.scrollIntoView({block:'nearest',behavior:'smooth'});
        break;
      }
      case 'zoom-office':
        enlargedOffice=!enlargedOffice;
        render();
        document.querySelector('[data-do=zoom-office]')?.focus({preventScroll:true});
        break;
      case 'close': $('#modal').close(); break;
      case 'agent-view': agentDetail(id); break;
      case 'grok-work-add': grokWorkForm(); break;
      case 'grok-work-review': await act('grok-work-review',{id}); break;
      case 'task-view': taskDetail(id); break;
      case 'assessment-edit': assessmentForm(id,Number(control.dataset.metric)); break;
      case 'phase-evidence': phaseEvidence(id,control.dataset.day,Number(control.dataset.metric)); break;
      case 'phase-card-view': phaseCardDialog(id,false); break;
      case 'phase-card-edit': phaseCardDialog(id,true); break;
      case 'review-open': reviewForm(id,control.dataset.month); break;
      case 'review-view': reviewDetail(id); break;
      case 'review-ack': {
        const report=state.reviews.find(item=>item.id===id);
        if(!report) break;
        await act('review-ack',{id,org:report.org});
        reviewDetail(id);
        break;
      }
      case 'workflow-step': {
        const workflow=state.tasks.find(t=>t.id===id)?.workflow;
        const step=workflow?.results.length;
        if(!workflow?.steps[step]) break;
        activeDetail=null;
        modal(workflow.steps[step],'<label class="field">可核验结果或样本编号<textarea name="evidence" required maxlength="500"></textarea></label>',
          input=>act('transition',{id,op:'step',step,...input}),false,()=>taskDetail(id));
        break;
      }
      case 'workflow-handoff': {
        const requirement=state.tasks.find(t=>t.id===id)?.workflow?.requirement;
        if(requirement){
          activeDetail=null;
          modal('创建交接任务','<p>'+text(requirement)+'</p>'+field('confirmed','已核对并满足交接条件','checkbox','on',true),
            input=>act('handoff',{id,confirmed:input.confirmed==='on'}),false,()=>taskDetail(id));
          break;
        }
        await act('handoff',{id});
        taskDetail(id);
        notify('已保存');
        break;
      }
      case 'task': taskForm(state.agents.find(a=>a.id===id)); break;
      case 'agent': roleForm(); break;
      case 'crm-add': crmForm(); break;
      case 'branch': branchForm(); break;
      case 'grant': grantForm(); break;
      case 'post': postForm(); break;
      case 'org-state': await act('orgState'); notify('办公室状态已更新'); break;
      case 'post-step': await act('postStep',{id,status}); notify('演示发布状态已更新'); break;
      case 'revoke':
        activeDetail=null;
        modal('撤销筹建授权','<p class="muted">撤销后，负责人无法继续使用该授权筹建或增岗。</p>',()=>act('revoke',{id}));
        break;
      case 'execute':
        await roleExecutionForm(id,false);
        break;
      case 'execute-finish':
        await roleExecutionForm(id,true);
        break;
      case 'transition':
        if(op==='complete'){
          activeDetail=null;
          modal('登记演示结果','<label class="field">可核验结果或样本编号<textarea name="evidence" required maxlength="500"></textarea></label>',
            input=>act('transition',{id,op,...input,output:state.tasks.find(t=>t.id===id)?.output}),false,()=>taskDetail(id));
          break;
        }
        await act('transition',{id,op});
        taskDetail(id);
        notify('任务状态已更新');
        break;
    }
  } catch(error){notify(error.message);}
});
refresh().catch(error=>notify(error.message));
let polling;
const stream=new EventSource('/api/events');
stream.onopen=()=>{
  health(true,'事件流已连接');
  clearInterval(polling);
  polling=undefined;
  refresh().catch(error=>notify(error.message));
};
stream.addEventListener('change',()=>refresh().catch(error=>notify(error.message)));
stream.onerror=()=>{
  health(false,'重连中');
  if(!polling) polling=setInterval(()=>refresh().catch(()=>{}),5000);
};
setInterval(()=>{if(state && view==='office') refresh().catch(()=>render());},30000);


