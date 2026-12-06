import { createSign } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { beijingDay } from './phase-one.mjs';

const scope='https://www.googleapis.com/auth/analytics.readonly';
const tokenEndpoint='https://oauth2.googleapis.com/token';
const encode=value=>Buffer.from(JSON.stringify(value)).toString('base64url');
const calendarDay=date=>date.toISOString().slice(0,10);
const hostFilter={filter:{fieldName:'hostName',inListFilter:{values:['sellgloves.com','www.sellgloves.com']}}};
const metricNames=['totalUsers','sessions','screenPageViews','keyEvents'];

export function analyticsPeriods(now=new Date()){
  const end=new Date(beijingDay(now)+'T00:00:00Z');
  const currentStart=new Date(Date.UTC(end.getUTCFullYear(),end.getUTCMonth(),1));
  const previousEnd=new Date(currentStart.getTime()-86400000);
  const previousStart=new Date(Date.UTC(previousEnd.getUTCFullYear(),previousEnd.getUTCMonth(),1));
  const previous={startDate:calendarDay(previousStart),endDate:calendarDay(previousEnd),closed:true};
  const yesterday=calendarDay(new Date(end.getTime()-86400000));
  return end>currentStart
    ?[previous,{startDate:calendarDay(currentStart),endDate:yesterday,closed:false}]
    :[previous];
}

export function analyticsConfigured(env=process.env){
  return /^\d+$/.test(env.OFFICE_GA4_PROPERTY_ID ?? '') && Boolean(env.OFFICE_GA4_CREDENTIALS_FILE);
}

async function googleJson(url,options,request){
  const response=await request(url,{...options,signal:AbortSignal.timeout(18000)});
  if(!response.ok) throw new Error('GA4 HTTP '+response.status);
  return response.json();
}

export async function googleAnalyticsToken(credentialsFile,request=fetch){
  const account=JSON.parse(await readFile(credentialsFile,'utf8'));
  if(account.type!=='service_account' || !account.client_email || !account.private_key) throw new Error('GA4 service account required');
  const issued=Math.floor(Date.now()/1000);
  const message=encode({alg:'RS256',typ:'JWT'})+'.'+encode({
    iss:account.client_email,scope,aud:tokenEndpoint,iat:issued,exp:issued+3600,
  });
  const signature=createSign('RSA-SHA256').update(message).sign(account.private_key).toString('base64url');
  const result=await googleJson(tokenEndpoint,{method:'POST',body:new URLSearchParams({
    grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion:message+'.'+signature,
  })},request);
  if(!result.access_token) throw new Error('GA4 token unavailable');
  return result.access_token;
}

export async function fetchSiteAnalytics({property,token,period},request=fetch){
  if(!/^\d+$/.test(property)) throw new Error('GA4 invalid property');
  const url='https://analyticsdata.googleapis.com/v1beta/properties/'+property+':runReport';
  const base={dateRanges:[{startDate:period.startDate,endDate:period.endDate}],dimensionFilter:hostFilter};
  const query=fields=>googleJson(url,{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
    body:JSON.stringify({...base,...fields})},request);
  const sourceDimensions=['sessionDefaultChannelGroup','sessionSourceMedium'];
  const sourceOrder=[{metric:{metricName:'sessions'},desc:true},...sourceDimensions.map(dimensionName=>({dimension:{dimensionName}}))];
  const totals=query({metrics:metricNames.map(name=>({name}))});
  const breakdown=query({dimensions:sourceDimensions.map(name=>({name})),metrics:[{name:'sessions'},{name:'keyEvents'}],orderBys:sourceOrder,limit:1000});
  const [summary,sources]=await Promise.all([totals,breakdown]);
  const rows=[...(sources.rows ?? [])];
  const expected=sources.rowCount ?? rows.length;
  if(expected>10000) throw new Error('GA4 source breakdown exceeds configured row limit');
  while(rows.length<expected){
    const next=await query({dimensions:sourceDimensions.map(name=>({name})),metrics:[{name:'sessions'},{name:'keyEvents'}],
      orderBys:sourceOrder,limit:1000,offset:rows.length});
    if(!next.rows?.length) throw new Error('GA4 source breakdown incomplete');
    rows.push(...next.rows);
  }
  const measure=(row,i)=>Number(row?.metricValues?.[i]?.value ?? 0);
  return {...period,month:period.startDate.slice(0,7),updatedAt:new Date().toISOString(),
    totals:Object.fromEntries(metricNames.map((name,i)=>[name,measure(summary.rows?.[0],i)])),
    timeZone:summary.metadata?.timeZone ?? '',
    thresholded:Boolean(summary.metadata?.subjectToThresholding || sources.metadata?.subjectToThresholding),
    sources:rows.map(row=>({channel:row.dimensionValues[0].value,source:row.dimensionValues[1].value,
      sessions:measure(row,0),keyEvents:measure(row,1)})),
  };
}
