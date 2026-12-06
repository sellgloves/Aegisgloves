import { hrDayStart } from './public/assessment.js';

const dayFormat=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',dateStyle:'short'});
export const beijingDay=(at=new Date())=>dayFormat.format(at);
const dateAt=day=>new Date(day+'T00:00:00Z');
export const phaseChannels=['Facebook','WhatsApp','Instagram','LinkedIn','海关数据','展会信息','Google 地图'];
const posts=[[0,3],[2,1],[0,2],[3,1],[0,2]];
const target=(name,count)=>({name,count});
const workdays=[1,2,3,4,5];
const checkOnly=new Set(['hr','lead','engineer','finance']);

function targets(weekday){
  return {
    customs:phaseChannels.map((channel,i)=>target(channel+' · 新增去重企业',[8,2,6,10,14,8,12][i])),
    research:[target('合格企业背调',40)],
    contacts:[target('核验采购联系人',30)],
    sales:[
      target('实际发出的首封开发信（按企业去重）',20),
      target('处理到期业务邮件及回复队列',1),
      target('处理社媒有效入站咨询及到期对话',1),
      target('处理已授权 WhatsApp 入站询盘及到期跟进',1),
    ],
    social:posts[weekday-1].map(i=>target(phaseChannels[i]+(i===1?' · 实际发布状态':' · 实际发布帖子'),1)),
    'site-seo':[
      target('官网重点页面检查（首页、守备手套、击球手套）',3),
      target('SEO／GEO 优化稿或已发布改动复验记录',1),
      target('美国自然搜索与官网询盘变化记录',1),
      ...(weekday===5?[target('GEO 周报（买家问题、品牌提及与官网引用）',1)]:[]),
    ],
    design:[target('通过审核的素材图',3)],
    intel:[target('高价值市场情报',1),...(weekday===5?[target('市场情报周报',1)]:[])],
    follow:[target('复核到期跟单并处理队列',1)],
    expansion:[target('复核筹建队列及到期里程碑',1)],
    mobile:[target('复核授权发布队列及到期发布单',1)],
    lead:[target('汇总并复核岗位任务结果',1)],
    hr:[target('核对当日岗位派单覆盖',1),target('抽检真实成果证据或记录无样本',1),target('交接异常或记录无异常',1)],
    engineer:[target('检查本地数据关联及入口状态',1)],
    finance:[target('归集本地任务费用并复核预算',1)],
  };
}

export function nextPhaseCardDay(state,at=new Date()){
  const today=beijingDay(at);
  const date=dateAt(state.phaseOne?.next && state.phaseOne.next>today?state.phaseOne.next:today);
  while(!workdays.includes(date.getUTCDay()) ||
    state.phaseOne?.days.some(item=>item.day===date.toISOString().slice(0,10))){
    date.setUTCDate(date.getUTCDate()+1);
  }
  return date.toISOString().slice(0,10);
}

function roleTargets(state,agent,day,weekday){
  const version=state.phaseGoalVersions?.findLast(item=>item.agent===agent && item.effective<=day);
  return (targets(weekday)[agent] ?? []).map((metric,index)=>({
    ...metric,count:version?.counts[weekday-1]?.[index] ?? metric.count,
  }));
}

export function phaseTaskCards(state,at=new Date()){
  const effective=nextPhaseCardDay(state,at);
  return state.agents.filter(agent=>agent.org==='hq' && Object.hasOwn(targets(1),agent.id)).map(agent=>{
    const version=state.phaseGoalVersions?.findLast(item=>item.agent===agent.id && item.effective<=effective);
    return {agent:agent.id,effective,revision:version?.revision ?? 'default',
      days:workdays.map(weekday=>roleTargets(state,agent.id,effective,weekday)
        .map(target=>({...target,max:checkOnly.has(agent.id)?1:10000})))};
  });
}

export function syncPhaseOne(state,at=new Date()){
  const today=beijingDay(at);
  const phase=state.phaseOne ??= {start:today,next:today,days:[]};
  let changed=false;
  while(phase.next<=today){
    const day=phase.next;
    const date=dateAt(day);
    const weekday=date.getUTCDay();
    if(weekday>=1 && weekday<=5){
      const plan=targets(weekday);
      const jobs=state.agents.filter(agent=>agent.org==='hq' && Object.hasOwn(plan,agent.id))
        .map(agent=>({agent:agent.id,targets:roleTargets(state,agent.id,day,weekday).map(metric=>({...metric,receipts:[]}))}));
      phase.days.push({day,jobs});
    }
    date.setUTCDate(date.getUTCDate()+1);
    phase.next=date.toISOString().slice(0,10);
    changed=true;
  }
  for(const day of phase.days){
    if(day.closed) continue;
    const hr=day.jobs.find(job=>job.agent==='hr');
    if(hr?.targets[1]?.receipts.some(receipt=>receipt.outcome==='no-samples') && phaseHasBusinessSamples(day)){
      hr.superseded ??= [];
      hr.superseded.push(...hr.targets[1].receipts,...hr.targets[2].receipts);
      hr.targets[1].receipts=[];
      hr.targets[2].receipts=[];
      changed=true;
    }
    if(day.day===today && !state.paused){
      for(const job of day.jobs){
        if(!job.targets[0]?.count || job.targets[0].receipts.length || job.agent==='hr' && at.getTime()<hrDayStart(day.day)) continue;
        const evidence=localReview(state,job,day);
        if(!evidence) continue;
        job.targets[0].receipts.push({ref:'local:'+day.day+':'+job.agent,evidence,at:at.toISOString()});
        changed=true;
      }
    }
    if(day.day>=today) continue;
    day.closed=true;
    for(const job of day.jobs){
      const graded=job.targets.filter(metric=>metric.count>0);
      job.score=graded.length?(graded.every(metric=>metric.receipts.length>=metric.count)?100:0):null;
    }
    changed=true;
  }
  return changed;
}

export function phaseHasBusinessSamples(day){
  return day.jobs.some(job=>job.agent!=='hr' && job.targets.some(metric=>
    metric.receipts.some(receipt=>!receipt.ref.startsWith('local:'))));
}

export function missingPhaseRoles(state,day){
  const plan=targets(dateAt(day.day).getUTCDay());
  return state.agents.filter(item=>item.org==='hq' && Object.hasOwn(plan,item.id) &&
    !day.jobs.some(entry=>entry.agent===item.id && entry.targets.length===plan[item.id].length)).map(item=>item.role);
}

export function localReview(state,job,day){
  const {agent}=job;
  const localTasks=state.tasks.filter(task=>task.org==='hq');
  const queue=day.jobs.flatMap(item=>item.targets);
  switch(agent){
    case 'lead':
      return `已建立当日结果汇总，本地任务项 ${queue.length}，检查时已有 ${queue.filter(metric=>metric.receipts.length>=metric.count).length} 项达标。关账结果见绩效榜。`;
    case 'hr': {
      const plan=targets(dateAt(day.day).getUTCDay());
      const expected=state.agents.filter(item=>item.org==='hq' && Object.hasOwn(plan,item.id));
      const missing=missingPhaseRoles(state,day);
      return `计划 ${expected.length} 个岗位，实际派单 ${day.jobs.length} 个，共 ${queue.length} 个任务项。`+
        (missing.length?`需补查的岗位：${missing.join('、')}。`:'岗位派单覆盖检查完成。')+
        '请继续完成成果证据抽检和异常交接。';
    }
    case 'engineer':
      if(!localTasks.every(task=>state.agents.some(item=>item.org==='hq' && item.id===task.agent))) return null;
      return `本地任务关联校验通过，共 ${localTasks.length} 个任务。本次检查覆盖本地系统。`;
    case 'finance': {
      const costs=localTasks.filter(task=>beijingDay(new Date(task.created))===day.day).map(task=>task.cost);
      if(!costs.every(cost=>Number.isFinite(cost) && cost>=0)) return null;
      const total=costs.reduce((sum,cost)=>sum+cost,0);
      const budget=state.orgs.find(org=>org.id==='hq').budget;
      return `本地记录当日费用 ${total}，总部预算 ${budget}。外部账单需另行对账。`;
    }
    default:
      return null;
  }
}

export function countCrmResult(state,record){
  if(state.paused || !record.verified || record.org!=='hq') return;
  const active=state.phaseOne?.days.find(day=>!day.closed && day.day===beijingDay(new Date(record.created)));
  const agent=record.type==='company'?'customs':'contacts';
  const index=record.type==='company'?phaseChannels.indexOf(record.channel):0;
  const job=active?.jobs.find(item=>item.agent===agent);
  const metric=job?.targets[index];
  const ref=record.type==='company'?record.identity:record.id;
  if(!metric?.count || state.phaseOne.days.some(day=>day.jobs.some(item=>item.agent===agent &&
    item.targets.some(target=>target.receipts.some(receipt=>receipt.ref===ref))))) return;
  metric.receipts.push({ref,evidence:record.evidence,at:record.created});
}
