const rate=(key,target,weight)=>({key,target,weight,kind:'rate'});
const volume=(key,target,weight)=>({key,target,weight,kind:'count'});
const check=(key,weight)=>({key,target:1,weight,kind:'check'});
const ceiling=(key,target,weight)=>({key,target,weight,kind:'ceiling'});

const plans={
  hr:[rate('配置完整率',100,30),rate('派单及时率',95,25),rate('评分证据完整率',100,30),rate('预算配置准确率',100,15)],
  lead:[volume('合格企业',400,30),rate('及时交付率',95,25),rate('质量抽检通过率',95,30),check('预算达标',15)],
  customs:[volume('调查企业数',500,30),rate('来源完整率',100,25),rate('品类准确率',95,35),rate('去重率',100,10)],
  research:[volume('企业背调报告',400,35),rate('来源完整率',100,20),rate('抽检准确率',95,35),ceiling('重复率',2,10)],
  contacts:[volume('合格商务联系人',300,30),rate('联系人验证率',90,30),rate('岗位准确率',95,30),rate('来源完整率',100,10)],
  sales:[volume('合格开发信草稿',300,25),rate('审核通过率',90,25),rate('回复及时率',95,30),rate('高意向询盘移交及时率',95,20)],
  follow:[rate('到期任务完成率',95,40),rate('记录完整率',100,30),rate('报价移交及时率',95,30)],
  intel:[volume('市场周报',4,25),volume('高价值情报',20,25),rate('证据准确率',95,35),rate('及时交付率',95,15)],
  design:[volume('审核通过图片',60,30),volume('审核通过视频',15,25),rate('素材合规率',100,25),rate('一次通过率',80,20)],
  social:[volume('内容排期数',60,25),rate('发布成功率',98,25),rate('回复及时率',95,30),volume('周复盘数',4,20)],
  'site-seo':[rate('重点页面检查完成率',100,30),rate('优化项复验通过率',95,35),rate('GEO 抽测证据完整率',100,20),rate('搜索与询盘归因报告及时率',95,15)],
  expansion:[rate('筹建里程碑按期率',95,30),rate('资料完整率',100,25),rate('验收通过率',95,25),check('预算达标',20)],
  mobile:[rate('有效排期准点发布率',95,35),rate('发布证据完整率',100,25),rate('账号与素材匹配率',100,25),rate('异常按时处理率',95,15)],
  engineer:[rate('系统可用率',99.5,35),rate('修复及时率',95,25),rate('发布验证率',100,25),check('无未审批变更',15)],
  finance:[rate('费用归集完整率',100,30),check('月报准时',25),rate('预警准确率',100,25),rate('抽样完成率',100,20)],
};

export function assessmentFor(agent) {
  const mapped=agent.id==='eu-lead'?'expansion':agent.id;
  if(Object.hasOwn(plans,mapped)) return plans[mapped];
  return agent.kpi && agent.target>0?[volume(agent.kpi,agent.target,100)]:[];
}
export function assessmentMonth(date=new Date()) {
  return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit'}).format(date);
}
export function isValidActual(metric,actual){
  if(!Number.isFinite(actual) || actual<0) return false;
  if(metric.kind==='check') return actual===0 || actual===1;
  if(metric.kind==='count') return Number.isSafeInteger(actual);
  return actual<=100;
}
export function metricPoints(metric,actual) {
  if(metric.kind==='check') return actual*metric.weight;
  if(metric.kind==='ceiling') return actual<=metric.target?metric.weight:metric.target/actual*metric.weight;
  return Math.min(actual/metric.target,1)*metric.weight;
}

export const reviewThreshold=90;
export const hrDayStart=day=>Date.parse(day+'T10:30:00+08:00');

export function assessmentResult(agent,records,month,phaseOne){
  const jobs=phaseOne?.days.filter(day=>day.day.startsWith(month))
    .flatMap(day=>day.jobs.filter(job=>job.agent===agent.id)) ?? [];
  if(agent.org==='hq' && jobs.length){
    const eligible=jobs.filter(job=>job.targets.some(target=>target.count>0));
    const closed=eligible.filter(job=>Number.isFinite(job.score));
    const metric=rate('第一阶段日达标率',100,100);
    if(month>=assessmentMonth() || !closed.length || closed.length!==eligible.length){
      return {metrics:[{metric}],score:null,signature:null,needsReview:false,phaseOne:true};
    }
    const score=Math.round(closed.reduce((sum,job)=>sum+job.score,0)/closed.length*100)/100;
    const record={actual:score,evidence:'按 '+closed.length+' 个计划工作日的日绩效平均值计分。'};
    return {metrics:[{metric,record}],score,signature:JSON.stringify(['phase-one',month,...closed.map(job=>job.score)]),
      needsReview:score<reviewThreshold,phaseOne:true};
  }
  const actuals=new Map(records.filter(item=>item.agent===agent.id && item.org===agent.org && item.month===month)
    .map(item=>[item.metric,item]));
  const metrics=assessmentFor(agent).map(metric=>({metric,record:actuals.get(metric.key)}));
  const complete=metrics.length>0 && metrics.every(item=>item.record);
  if(!complete) return {metrics,score:null,signature:null,needsReview:false};
  const total=metrics.reduce((sum,{metric,record})=>sum+metricPoints(metric,record.actual),0);
  const score=Math.round((total+Number.EPSILON)*100)/100;
  const signature=JSON.stringify(metrics.map(({metric,record})=>[metric.key,metric.kind,metric.target,metric.weight,record.actual]));
  return {metrics,score,signature,needsReview:score<reviewThreshold};
}

export function adjacentMonth(month,offset){
  const [year,number]=month.split('-').map(Number);
  return new Date(Date.UTC(year,number-1+offset,1)).toISOString().slice(0,7);
}

