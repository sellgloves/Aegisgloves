import { readFile } from 'node:fs/promises';

export const bingConfigured=(env=process.env)=>Boolean(env.OFFICE_BING_CREDENTIALS_FILE);

export async function bingSearchRows(credentialsFile,request=fetch){
  const {clientId,clientSecret,refreshToken,siteUrl='https://www.sellgloves.com/'}=
    JSON.parse(await readFile(credentialsFile,'utf8'));
  const site=new URL(siteUrl);
  if(site.protocol!=='https:' || !['sellgloves.com','www.sellgloves.com'].includes(site.hostname) ||
    site.port || site.pathname!=='/' || site.search || site.hash || site.username || site.password){
    throw new Error('Bing property must match sellgloves.com');
  }
  if(!clientId || !clientSecret || !refreshToken) throw new Error('Bing OAuth configuration missing');
  const tokenResponse=await request('https://www.bing.com/webmasters/oauth/token',{method:'POST',
    body:new URLSearchParams({client_id:clientId,client_secret:clientSecret,refresh_token:refreshToken,grant_type:'refresh_token'}),
    signal:AbortSignal.timeout(15000),redirect:'error'});
  if(!tokenResponse.ok) throw new Error('Bing token HTTP '+tokenResponse.status);
  const {access_token:token}=await tokenResponse.json();
  if(!token) throw new Error('Bing access token unavailable');
  const url=new URL('https://www.bing.com/webmaster/api.svc/json/GetRankAndTrafficStats');
  url.searchParams.set('siteUrl',site.href);
  const response=await request(url,{headers:{Authorization:'Bearer '+token},signal:AbortSignal.timeout(15000),redirect:'error'});
  if(!response.ok) throw new Error('Bing Webmaster HTTP '+response.status);
  const {d}=await response.json();
  if(!Array.isArray(d)) throw new Error('Invalid Bing search response');
  return d;
}

function bingReportDay(value){
  const match=/^\/Date\((-?\d+)([+-])(\d{2})(\d{2})\)\/$/.exec(value);
  if(!match) return typeof value==='string'?value.slice(0,10):'';
  const offset=(Number(match[3])*60+Number(match[4]))*(match[2]==='-'?-60000:60000);
  const local=new Date(Number(match[1])+offset);
  return Number.isFinite(local.getTime())?local.toISOString().slice(0,10):'';
}

export function summarizeBing(rows,periods){
  const days=new Map();
  for(const row of rows){
    const day=bingReportDay(row.Date);
    if(!/^\d{4}-\d{2}-\d{2}$/.test(day) ||
      ![row.Clicks,row.Impressions].every(value=>Number.isSafeInteger(value) && value>=0)) continue;
    days.set(day,row);
  }
  return periods.map(period=>{
    const records=[...days].filter(([day])=>day>=period.startDate && day<=period.endDate);
    const clicks=records.reduce((sum,[,row])=>sum+row.Clicks,0);
    const impressions=records.reduce((sum,[,row])=>sum+row.Impressions,0);
    return {...period,month:period.startDate.slice(0,7),daysReported:records.length,clicks,impressions,
      updatedAt:new Date().toISOString()};
  }).filter(report=>report.daysReported>0);
}
