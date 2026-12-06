import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import { workflowFor } from './public/workflows.js';
import { adjacentMonth, assessmentFor, assessmentMonth, assessmentResult, metricPoints } from './public/assessment.js';
import { draftWithGrok, draftWithGrokBuild } from './grok-review.mjs';
import { phaseTaskCards, syncPhaseOne } from './phase-one.mjs';
import { templates, scripts } from './public/sales-content.js';
import { analyticsPeriods, fetchSiteAnalytics } from './site-analytics.mjs';
import { summarizeBing } from './bing-analytics.mjs';

async function start(dbFile) {
  const processHandle=spawn(process.execPath,['server.mjs'],{
    env:{...process.env,PORT:'0',OFFICE_DB:dbFile,XAI_API_KEY:'',OFFICE_GROK_BUILD:'0',OFFICE_PHASE_ONE:'0'},
    stdio:['ignore','pipe','inherit'],
  });
  const stopped=once(processHandle,'exit');
  const lines=createInterface({input:processHandle.stdout});
  const origin=await Promise.race([once(lines,'line').then(([line])=>line),stopped.then(()=>{throw new Error('server exited early');})]);
  return {
    origin,
    close:async()=>{processHandle.kill();await stopped;},
    state:async()=>(await fetch(origin+'/api/state')).json(),
    action:async body=>{
      const response=await fetch(origin+'/api/actions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
      return {status:response.status,value:await response.json()};
    },
  };
}

test('第一阶段按北京时间派单、全达标计分、漏项和缺席归零',()=>{
  const agents=['customs','sales','social','engineer','site-seo'].map(id=>({id,org:'hq'}));
  const state={agents,tasks:[],orgs:[{id:'hq',budget:100}]};
  const monday=new Date('2026-12-07T00:00:00+08:00');
  assert.equal(syncPhaseOne(state,monday),true);
  assert.equal(syncPhaseOne(state,monday),false);
  const mondayJobs=state.phaseOne.days[0].jobs;
  const sales=mondayJobs.find(job=>job.agent==='sales');
  const social=mondayJobs.find(job=>job.agent==='social');
  assert.equal(mondayJobs.find(job=>job.agent==='customs').targets.reduce((sum,target)=>sum+target.count,0),60);
  assert.deepEqual(mondayJobs.find(job=>job.agent==='site-seo').targets.map(target=>target.count),[3,1,1]);
  assert.equal(sales.targets[0].count,20);
  assert.deepEqual(sales.targets.slice(1).map(target=>target.name),[
    '处理到期业务邮件及回复队列',
    '处理社媒有效入站咨询及到期对话',
    '处理已授权 WhatsApp 入站询盘及到期跟进',
  ]);
  assert.deepEqual(social.targets.map(target=>target.name),['Facebook · 实际发布帖子','LinkedIn · 实际发布帖子']);
  sales.targets[0].receipts=Array.from({length:20},(_,i)=>({ref:String(i)}));
  for(const [i,target] of sales.targets.slice(1).entries()) target.receipts=[{ref:'queue-'+i}];
  social.targets[0].receipts=[{ref:'facebook-receipt'}];
  syncPhaseOne(state,new Date('2026-12-12T00:00:00+08:00'));
  assert.equal(sales.score,100);
  assert.equal(social.score,0);
  assert.equal(mondayJobs.find(job=>job.agent==='engineer').score,100);
  assert.equal(state.phaseOne.days.length,5);
  assert.match(state.phaseOne.days[4].jobs.find(job=>job.agent==='site-seo').targets.at(-1).name,/GEO 周报/);
  assert.ok(state.phaseOne.days[1].jobs.every(job=>job.score===0));
  const result=assessmentResult(agents[1],[],'2026-12',{days:state.phaseOne.days.map(day=>({...day,day:day.day.replace('2026-12','2025-12')}))});
  assert.equal(result.score,null);
  const historic=assessmentResult(agents[1],[],'2025-12',{days:state.phaseOne.days.map(day=>({...day,day:day.day.replace('2026-12','2025-12')}))});
  assert.equal(historic.score,20);
  assert.equal(historic.needsReview,true);
});

test('AI HR 北京时间 10:30 启动，只有派单凭证时当天归零',()=>{
  const state={agents:['hr','sales'].map(id=>({id,org:'hq',role:id})),tasks:[],orgs:[{id:'hq',budget:100}]};
  const sync=time=>syncPhaseOne(state,new Date(time));
  sync('2026-12-07T10:29:00+08:00');
  const day=state.phaseOne.days[0];
  const hr=day.jobs.find(job=>job.agent==='hr');
  assert.deepEqual(hr.targets.map(target=>target.receipts.length),[0,0,0]);
  sync('2026-12-07T10:30:00+08:00');
  assert.deepEqual(hr.targets.map(target=>target.receipts.length),[1,0,0]);
  hr.targets[1].receipts.push({ref:'no-samples-1',outcome:'no-samples'});
  hr.targets[2].receipts.push({ref:'no-issues-1',outcome:'no-issues'});
  day.jobs.find(job=>job.agent==='sales').targets[0].receipts.push({ref:'buyer.example'});
  sync('2026-12-07T23:55:00+08:00');
  assert.deepEqual(hr.targets.map(target=>target.receipts.length),[1,0,0]);
  assert.equal(hr.superseded.length,2);
  sync('2026-12-08T00:00:00+08:00');
  assert.equal(hr.score,0);
});

test('岗位总任务卡修改从未派单的下一个工作日生效',()=>{
  const state={agents:[{id:'sales',org:'hq'}],tasks:[],orgs:[{id:'hq',budget:100}]};
  const monday=new Date('2026-12-07T10:30:00+08:00');
  syncPhaseOne(state,monday);
  const [card]=phaseTaskCards(state,monday);
  assert.equal(card.effective,'2026-12-08');
  const counts=card.days.map(day=>day.map(metric=>metric.count));
  counts[1][0]=28;
  counts[2]=counts[2].map(()=>0);
  state.phaseGoalVersions=[{agent:'sales',effective:card.effective,revision:'updated',counts}];
  syncPhaseOne(state,new Date('2026-12-10T00:00:00+08:00'));
  const [first,second,third]=state.phaseOne.days;
  assert.equal(first.jobs[0].targets[0].count,20);
  assert.equal(second.jobs[0].targets[0].count,28);
  assert.equal(third.jobs[0].score,null);
});

test('CEO 任务卡按版本保存，拒绝过期编辑和无法执行的频次',async context=>{
  const app=await start(':memory:');
  context.after(()=>app.close());
  const {phaseTaskCards:cards}=await app.state();
  assert.equal(cards.length,15);
  const sales=cards.find(item=>item.agent==='sales'), hr=cards.find(item=>item.agent==='hr');
  const request=card=>({action:'phase-card-update',agent:card.agent,effective:card.effective,
    revision:card.revision,counts:card.days.map(day=>day.map(metric=>metric.count))});
  const invalid=request(hr);
  invalid.counts[0][0]=2;
  assert.equal((await app.action(invalid)).status,400);
  const changed=request(sales);
  changed.counts[0][0]=24;
  const result=await app.action(changed);
  assert.equal(result.status,200);
  assert.equal(result.value.phaseTaskCards.find(item=>item.agent==='sales').days[0][0].count,24);
  assert.equal((await app.action(changed)).status,409);
});

test('开发信和话术可访问，真实批次按版本去重',async context=>{
  assert.equal(templates.length,1000);
  assert.equal(new Set(templates.map(item=>item.id)).size,1000);
  assert.equal(new Set(templates.map(item=>item.body)).size,1000);
  assert.equal(scripts.length,30);
  const app=await start(':memory:');
  context.after(()=>app.close());
  assert.equal((await fetch(app.origin+'/sales-library')).status,200);
  const feedback={action:'sales-feedback',id:'DEV-0001',batch:'cohort-a',version:'base',used:10,replies:2,qualified:1};
  assert.equal((await app.action({...feedback,qualified:3})).status,400);
  assert.equal((await app.action({...feedback,version:'unknown'})).status,409);
  assert.equal((await app.action(feedback)).status,200);
  assert.equal((await app.action(feedback)).status,409);
  assert.equal((await app.state()).salesLibrary['DEV-0001'].feedback[0].qualified,1);
  const result=await draftWithGrok({key:'test',model:'test',locale:'zh-CN',purpose:'sales',stats:{used:10}},
    async(_,request)=>{
      assert.match(JSON.parse(request.body).instructions,/qualified inquiry rate/);
      return {ok:true,json:async()=>({status:'completed',output:[{type:'message',content:[{
        type:'output_text',text:JSON.stringify({causes:'说明',plan:'Candidate message',checkpoint:'检查询盘率'})}]}]})};
    });
  assert.equal(result.plan,'Candidate message');
});

test('GA4 整站汇总按自然月覆盖、来源明细使用会话口径',async()=>{
  const first=analyticsPeriods(new Date('2027-01-01T01:00:00+08:00'));
  assert.deepEqual(first,[{startDate:'2026-12-01',endDate:'2026-12-31',closed:true}]);
  assert.deepEqual(analyticsPeriods(new Date('2027-01-02T01:00:00+08:00'))[1],
    {startDate:'2027-01-01',endDate:'2027-01-01',closed:false});
  const metrics=(...values)=>({metricValues:values.map(value=>({value:String(value)}))});
  const report=await fetchSiteAnalytics({property:'123',token:'test-only',period:first[0]},async(url,request)=>{
    assert.match(url,/properties\/123:runReport$/);
    const query=JSON.parse(request.body);
    assert.deepEqual(query.dimensionFilter.filter.inListFilter.values,['sellgloves.com','www.sellgloves.com']);
    const data=query.dimensions?{rows:[{
      dimensionValues:[{value:'Organic Search'},{value:'google / organic'}],...metrics(8,1),
    }]}:{rows:[metrics(12,18,30,4)],metadata:{timeZone:'Asia/Shanghai'}};
    return {ok:true,json:async()=>data};
  });
  assert.deepEqual(report.totals,{totalUsers:12,sessions:18,screenPageViews:30,keyEvents:4});
  assert.deepEqual(report.sources,[{channel:'Organic Search',source:'google / organic',sessions:8,keyEvents:1}]);
});

test('Bing 搜索表现按平台日期汇总且缺失月份保持为空',()=>{
  const periods=analyticsPeriods(new Date('2027-01-02T01:00:00+08:00'));
  const ms=Date.parse('2027-01-01T07:00:00Z');
  const result=summarizeBing([{Date:`/Date(${ms}-0800)/`,Clicks:3,Impressions:30}],periods);
  assert.equal(result.length,1);
  assert.equal(result[0].month,'2026-12');
  assert.equal(result[0].clicks,3);
  assert.equal(result[0].daysReported,1);
});

test('Grok 任务按岗位关联、只接收确认过的摘要且避免重复派单',async context=>{
  const app=await start(':memory:');
  context.after(()=>app.close());
  const {value}=await app.action({action:'task',agent:'sales',preset:'on'});
  const task=value.tasks[0];
  const request={action:'grok-work-enqueue',kind:'whatsapp',task:task.id,evidence:'已授权的采购询盘，希望索取目录。'};
  assert.equal((await app.action(request)).status,400);
  assert.equal((await app.action({...request,publicConfirmed:true,evidence:'person@example.com'})).status,400);
  assert.equal((await app.action({...request,publicConfirmed:true,kind:'geo'})).status,403);
  const result=await app.action({...request,publicConfirmed:true});
  assert.equal(result.status,200);
  const [job]=result.value.grokAssignments;
  assert.equal(job.task,task.id);
  assert.equal(job.agent,'sales');
  assert.equal(job.status,'queued');
  assert.equal((await app.action({...request,publicConfirmed:true})).status,409);
  assert.equal((await app.action({action:'grok-work-review',id:job.id})).status,409);
});

test('运行中的演示任务不占正式任务并发名额',async context=>{
  const app=await start(':memory:');
  context.after(()=>app.close());
  const launch=async()=>{
    const {value}=await app.action({action:'task',agent:'research',preset:'on'});
    return app.action({action:'transition',id:value.tasks[0].id,op:'start'});
  };
  const first=await launch();
  assert.equal(first.status,200);
  assert.ok(first.value.tasks.some(t=>t.agent==='research' && t.id.startsWith('demo-') && t.status==='running'));
  assert.equal((await launch()).status,409);
});

test('总部审批、并发筹建、CRM 范围、模拟发布和重启恢复', {timeout:15000}, async context=>{
  const directory=await mkdtemp(join(tmpdir(),'trade-hq-'));
  const database=join(directory,'test.sqlite');
  let app=await start(database);
  context.after(async()=>{await app.close();await rm(directory,{recursive:true,force:true});});
  assert.equal((await fetch(app.origin)).status,200);
  assert.equal((await fetch(app.origin+'/office-scene.png')).headers.get('content-type'),'image/png');
  const roster=(await app.state()).agents.filter(agent=>agent.org==='hq');
  assert.equal(roster.length,15);
  assert.equal(roster.find(agent=>agent.id==='site-seo').room,'品牌营销');
  assert.equal(workflowFor('site-seo').handoff,'lead');
  for(const agent of roster){
    assert.equal(workflowFor(agent.id).steps.length,3,agent.id);
    assert.equal(assessmentFor(agent).reduce((sum,metric)=>sum+metric.weight,0),100,agent.id);
    const visited=new Set();
    for(let id=agent.id;id!=='ceo';id=workflowFor(id).handoff){
      assert.ok(!visited.has(id),agent.id+' has a handoff cycle');
      visited.add(id);
    }
  }
  await context.test('标准任务、带证据实绩和不同指标的计分规则',async()=>{
    const taskResult=await app.action({action:'task',agent:'research',preset:'on',title:'指定测试批次'});
    assert.equal(taskResult.status,200);
    const task=taskResult.value.tasks[0];
    assert.equal(task.title,'企业背调报告');
    assert.equal(task.brief,'指定测试批次');
    assert.equal(task.standard,true);
    const metrics=assessmentFor(roster.find(agent=>agent.id==='research'));
    const scores=metrics.map((metric,index)=>metricPoints(metric,[360,100,92,1][index]));
    assert.equal(scores.reduce((sum,score)=>sum+score,0).toFixed(2),'95.39');
    assert.equal(metricPoints(metrics.at(-1),4),5);
    const entry={action:'assessment',agent:'research',month:assessmentMonth(),metric:'重复率',actual:1};
    assert.equal((await app.action(entry)).status,400);
    assert.equal((await app.action({...entry,actual:101,evidence:'抽检记录 A'})).status,400);
    assert.equal((await app.action({...entry,month:'2024-01',evidence:'抽检记录 A'})).status,409);
    assert.equal((await app.action({...entry,evidence:'抽检记录 A'})).status,200);
    const updated=await app.action({...entry,actual:2,evidence:'抽检记录 B'});
    assert.equal(updated.status,200);
    assert.equal(updated.value.assessments.length,1);
    assert.equal(updated.value.assessments[0].actual,2);
  });
  await context.test('低于90分才要求复盘，提交CEO后保留原考评快照',async()=>{
    const agent='contacts';
    const month=assessmentMonth();
    const member=roster.find(item=>item.id===agent);
    const metrics=assessmentFor(member);
    const read=async()=>assessmentResult(member,(await app.state()).assessments,month);
    const submit=body=>app.action({action:'review-submit',agent,month,...body});
    const report={causes:'待核实：部分联系人资料不全',plan:'每周验证新入库名单',checkpoint:'每周核查证据留存率'};
    assert.equal((await submit({...report,signature:null})).status,409);
    const assess=(metric,actual)=>app.action({action:'assessment',agent,month,metric,actual,evidence:'样本依据'});
    for(let i=0;i<metrics.length;i++) assert.equal((await assess(metrics[i].key,[200,90,95,100][i])).status,200);
    const boundary=await read();
    assert.equal(boundary.score,90);
    assert.equal((await submit({...report,signature:boundary.signature})).status,409);
    assert.equal((await assess(metrics[0].key,180)).status,200);
    const below=await read();
    assert.equal(below.score,88);
    assert.equal((await app.action({action:'review-grok',agent,month,signature:below.signature})).status,503);
    assert.equal((await submit({signature:below.signature,causes:report.causes})).status,400);
    const saved=await submit({...report,signature:below.signature});
    assert.equal(saved.status,200);
    const review=saved.value.reviews[0];
    assert.equal(review.nextMonth,adjacentMonth(month,1));
    assert.equal(adjacentMonth('2026-12',1),'2027-01');
    assert.equal((await submit({...report,signature:below.signature})).status,409);
    assert.equal((await app.action({action:'review-ack',org:'eu',id:review.id})).status,403);
    assert.ok((await app.action({action:'review-ack',id:review.id})).value.reviews[0].acknowledgedAt);
    assert.equal((await assess(metrics[0].key,190)).status,200);
    assert.equal((await submit({...report,signature:below.signature})).status,409);
    const latest=await read();
    assert.equal(latest.score,89);
    assert.equal((await submit({...report,signature:latest.signature})).value.reviews.length,2);
  });

  await context.test('审批前拒绝开工，暂停后恢复并登记成果',async()=>{
    let result=await app.action({action:'task',agent:'hr',title:'验证审批',approval:true});
    assert.equal(result.status,200);
    const id=result.value.tasks[0].id;
    const change=(op,extra={})=>app.action({action:'transition',id,op,...extra});
    assert.equal((await change('start')).status,409);
    assert.equal((await change('approve')).status,200);
    assert.equal((await change('start')).status,200);
    assert.equal((await change('pause')).status,200);
    assert.equal((await change('resume')).status,200);
    assert.equal((await change('start')).status,200);
    assert.equal((await change('complete',{evidence:'不能绕过流程'})).status,409);
    assert.equal((await change('step',{step:1,evidence:'不能跳步'})).status,409);
    assert.equal((await change('step',{step:0})).status,400);
    for(let step=0;step<3;step++){
      const results=await Promise.all([change('step',{step,evidence:'步骤 '+step}),change('step',{step,evidence:'重复提交'})]);
      assert.deepEqual(results.map(result=>result.status).sort(),[200,409]);
    }
    assert.equal((await change('complete')).status,400);
    result=await change('complete',{evidence:'样本 A'});
    assert.equal(result.status,200);
    assert.equal(result.value.tasks[0].status,'succeeded');
    assert.equal(result.value.tasks[0].evidence,'样本 A');
    assert.ok(result.value.tasks[0].completedAt);
  });

  await context.test('审批由模板强制，并将已完成成果交接一次',async()=>{
    const created=await app.action({action:'task',agent:'engineer',title:'验证强制审批'});
    const engineering=created.value.tasks[0];
    assert.equal(engineering.status,'waiting_approval');
    assert.equal((await app.action({action:'transition',id:engineering.id,op:'start'})).status,409);
    const upstream=(await app.action({action:'task',agent:'finance',title:'验证交接'})).value.tasks[0];
    const change=(op,extra={})=>app.action({action:'transition',id:upstream.id,op,...extra});
    // Finance goes to the human CEO, so use the procurement role for an employee-to-employee handoff.
    assert.equal(upstream.workflow.handoff,'ceo');
    assert.equal((await change('start')).status,200);
    const task=(await app.action({action:'task',agent:'contacts',title:'验证员工交接'})).value.tasks[0];
    const transition=(op,extra={})=>app.action({action:'transition',id:task.id,op,...extra});
    assert.equal((await transition('start')).status,200);
    for(let step=0;step<3;step++) assert.equal((await transition('step',{step,evidence:'证据 '+step})).status,200);
    assert.equal((await transition('complete',{evidence:'联系名单 A'})).status,200);
    assert.equal((await app.action({action:'handoff',id:task.id})).status,409);
    const handoff=()=>app.action({action:'handoff',id:task.id,confirmed:true});
    const result=await handoff();
    assert.equal(result.status,200);
    assert.equal(result.value.tasks[0].agent,'sales');
    assert.equal(result.value.tasks[0].sourceTask,task.id);
    assert.ok(result.value.tasks.find(item=>item.id===task.id).handoffConfirmedAt);
    assert.equal(result.value.tasks[0].status,'waiting_approval');
    assert.equal((await handoff()).status,409);
  });

  let branchId;
  await context.test('并发提交仅占一次名额和预算，越界及撤销后拒绝增岗',async()=>{
    const granted=await app.action({action:'grant',owner:'试点负责人',market:'日本',limit:1,slots:1,budget:400});
    assert.equal(granted.status,200);
    const grant=granted.value.grants[0].id;
    const createBranch=name=>app.action({action:'branch',name,business:'运动配件服务',market:'日本',budget:200,grant});
    const results=await Promise.all([createBranch('试点甲'),createBranch('试点乙')]);
    assert.deepEqual(results.map(r=>r.status).sort(),[200,409]);
    const state=await app.state();
    assert.equal(state.grants[0].used,1);
    assert.equal(state.grants[0].reserved,200);
    branchId=state.orgs.find(o=>o.grant===grant).id;
    assert.equal((await app.action({action:'orgState',org:branchId})).status,409);
    const role={action:'agent',org:branchId,delegated:true,name:'试点',role:'日本市场专员',room:'企业研究',duty:'核验样本',kpi:'核验数量',target:5,budget:100};
    assert.equal((await app.action(role)).status,200);
    assert.equal((await app.action(role)).status,409);
    assert.equal((await app.action({action:'revoke',id:grant})).status,200);
    assert.match((await app.action(role)).value.error,/授权已失效/);
    assert.equal((await app.action({action:'orgState',org:branchId})).status,200);
    assert.equal((await app.action({action:'task',org:branchId,agent:'hr',title:'越权'})).status,403);
  });

  await context.test('仅允许同组织关联 CRM 且官网去重',async()=>{
    const company={action:'crm',type:'company',name:'示例企业',identity:'https://www.example.com/',evidence:'样本',verified:'on'};
    const first=await app.action(company);
    assert.equal(first.status,200);
    assert.equal((await app.action({...company,identity:'https://example.com/catalog'})).status,409);
    const contact={action:'crm',type:'contact',name:'示例岗位',company:first.value.crm[0].id,identity:'Buyer',evidence:'内部记录'};
    assert.equal((await app.action({...contact,org:branchId})).status,403);
    assert.equal((await app.action(contact)).status,200);
  });

  await context.test('SSE 推送状态变更并拒绝全局暂停后的新任务',async()=>{
    const controller=new AbortController();
    try{
      const response=await fetch(app.origin+'/api/events',{signal:controller.signal});
      assert.match(response.headers.get('content-type'),/text\/event-stream/);
      const reader=response.body.getReader();
      const decoder=new TextDecoder();
      assert.match(decoder.decode((await reader.read()).value),/connected/);
      assert.equal((await app.action({action:'global'})).status,200);
      assert.match(decoder.decode((await reader.read()).value),/event: change/);
      assert.equal((await app.action({action:'task',agent:'hr',title:'仍暂停'})).status,409);
      assert.equal((await app.action({action:'global'})).status,200);
    } finally {controller.abort();}
  });

  await context.test('发布唯一键去重、未知状态对账、重复回执拒绝',async()=>{
    const post={action:'post',org:branchId,key:'example-1',account:'企业测试号',device:'演示手机',asset:'素材 V1',scheduled:'2026-01-01T01:00:00+08:00'};
    const created=await app.action(post);
    assert.equal(created.status,200);
    assert.equal((await app.action(post)).status,409);
    const id=created.value.posts[0].id;
    const step=status=>app.action({action:'postStep',id,org:branchId,status});
    assert.equal((await step('已送达手机')).status,409);
    for(const status of ['已审批','已送达手机','待手机确认','平台处理中','结果待核验','模拟回执已登记']){
      assert.equal((await step(status)).status,200,status);
    }
    assert.equal((await step('模拟回执已登记')).status,409);
    await app.close();
    const legacyDb=new DatabaseSync(database);
    const previous=JSON.parse(legacyDb.prepare('SELECT body FROM office WHERE id=1').get().body);
    previous.agents=previous.agents.filter(agent=>agent.id!=='expansion');
    legacyDb.prepare('UPDATE office SET body=? WHERE id=1').run(JSON.stringify(previous));
    legacyDb.close();
    app=await start(database);
    const persisted=await app.state();
    assert.equal(persisted.posts[0].receipt,'SIM-'+id);
    assert.equal(persisted.crm.length,2);
    assert.equal(persisted.agents.filter(agent=>agent.org==='hq' && agent.role==='分公司筹建负责人').length,1);
  });
});

test('Grok 草稿响应采用结构化输出并关闭响应存储',async()=>{
  const draft={causes:'待验证原因',plan:'下月行动',checkpoint:'每周检查'};
  const stats={score:88,metrics:[{metric:'建议数量',actual:4,target:7}]};
  const result=await draftWithGrok({key:'test-key',model:'test-model',locale:'zh-CN',stats},
    async(url,request)=>{
      const body=JSON.parse(request.body);
      assert.equal(url,'https://api.x.ai/v1/responses');
      assert.equal(body.store,false);
      assert.deepEqual(JSON.parse(body.input),stats);
      assert.deepEqual(body.text.format.schema.required,['causes','plan','checkpoint']);
      return Response.json({status:'completed',output:[{type:'message',content:[{type:'output_text',text:JSON.stringify(draft)}]}]});
    });
  assert.deepEqual(result,draft);
});

test('Grok Build 使用 Auto，在临时目录生成并校验单轮草稿',async()=>{
  const draft={causes:'样本原因',plan:'改进计划',checkpoint:'每周核查'};
  const stats={score:88,metrics:[{metric:'KPI 1',target:10,actual:8}]};
  const result=await draftWithGrokBuild({binary:'grok.exe',locale:'zh-CN',stats},async(binary,args,options)=>{
    assert.equal(binary,'grok.exe');
    assert.equal(args[args.indexOf('--model')+1],'auto');
    assert.equal(args[args.indexOf('--max-turns')+1],'1');
    assert.equal(args[args.indexOf('--tools')+1],'');
    assert.equal(args[args.indexOf('--cwd')+1],options.cwd);
    assert.ok(args.at(-1).endsWith(JSON.stringify(stats)));
    return {stdout:JSON.stringify({type:'result',is_error:false,result:JSON.stringify(draft)})};
  });
  assert.deepEqual(result,draft);
});

