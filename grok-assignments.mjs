import { beijingDay } from './phase-one.mjs';
import { grokPlans } from './public/workflows.js';

export function aggregateGrokWork(state,now=new Date()){
  const day=beijingDay(now);
  const current=new Date(day+'T00:00:00Z');
  const previousWeekEnd=new Date(current.getTime()-((current.getUTCDay()+6)%7+1)*86400000);
  const end=previousWeekEnd.toISOString().slice(0,10);
  const start=new Date(previousWeekEnd.getTime()-6*86400000).toISOString().slice(0,10);
  const jobs=[];
  const within=date=>date && date>=start && date<=end;
  const verified=state.crm.filter(item=>item.org==='hq' && item.verified && within(beijingDay(new Date(item.created))));
  const days=(state.phaseOne?.days ?? []).filter(item=>item.closed && within(item.day));
  const businessReceipts=days.reduce((sum,item)=>sum+item.jobs.reduce((subtotal,job)=>subtotal+
    job.targets.reduce((count,target)=>count+target.receipts.filter(receipt=>!receipt.ref.startsWith('local:')).length,0),0),0);
  if(verified.length || businessReceipts){
    jobs.push({kind:'operations',ref:start+'/'+end,stats:{start,end,
      verifiedCompanies:verified.filter(item=>item.type==='company').length,
      verifiedContacts:verified.filter(item=>item.type==='contact').length,
      verifiedInquiries:verified.filter(item=>item.type==='inquiry').length,
      businessReceipts,closedWorkdays:days.length,
    }});
  }
  const previousMonth=new Date(Date.UTC(current.getUTCFullYear(),current.getUTCMonth(),0)).toISOString().slice(0,7);
  const site=state.siteAnalytics.find(item=>item.month===previousMonth && item.closed);
  const bing=state.bingAnalytics.find(item=>item.month===previousMonth && item.closed);
  if(site || bing){
    const first=site?.sources.slice(0,8).map(row=>({channel:row.channel,sessions:row.sessions}));
    jobs.push({kind:'traffic',ref:previousMonth,stats:{month:previousMonth,
      ga4:site?{totals:site.totals,channels:first}:null,
      bing:bing?{clicks:bing.clicks,impressions:bing.impressions,daysReported:bing.daysReported}:null,
    }});
  }
  return jobs.map(item=>({...item,agent:grokPlans[item.kind].role}));
}
