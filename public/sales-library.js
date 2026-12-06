import { templates, scripts } from './sales-content.js';

const $=id=>document.getElementById(id);
const node=(tag,text)=>{
  const element=document.createElement(tag);
  element.textContent=text;
  return element;
};
const pageSize=12;
let state={};
let selected=templates[0];
let page=0;
const entry=()=>state.salesLibrary?.[selected?.id] ?? {versions:[],feedback:[]};
const active=()=>entry().versions.find(version=>version.id===entry().active);
const original=()=>[selected?.subject,selected?.body].filter(Boolean).join('\n\n');
const current=()=>active()?.plan ?? original();
const option=(value,caption=value)=>new Option(caption,value);

function filters(){
  const email=$('mode').value==='email';
  const items=email?templates:scripts;
  $('topic').replaceChildren(option('','全部场景'),...[...new Set(items.map(item=>item.scenario ?? item.stage))].map(value=>option(value)));
  for(const key of ['buyer','angle']){
    $(key+'-label').hidden=!email;
    $(key+'-label').style.display=email?'':'none';
    $(key).replaceChildren(option('','全部'),...[...new Set(templates.map(item=>item[key]))].map(value=>option(value)));
  }
}
function list(){
  const source=$('mode').value==='email'?templates:scripts;
  const query=$('search').value.trim().toLowerCase();
  const matches=source.filter(item=>(!$('topic').value || (item.scenario ?? item.stage)===$('topic').value) &&
    (!$('buyer').value || item.buyer===$('buyer').value) && (!$('angle').value || item.angle===$('angle').value) &&
    (!query || Object.values(item).join(' ').toLowerCase().includes(query)));
  const pages=Math.max(1,Math.ceil(matches.length/pageSize));
  page=Math.min(page,pages-1);
  const visible=matches.slice(page*pageSize,(page+1)*pageSize);
  if(!visible.includes(selected)) selected=visible[0];
  $('matches').replaceChildren(...visible.map(item=>{
    const button=node('button',[item.id,item.scenario ?? item.stage,item.buyer ?? item.situation,item.angle,item.approach].filter(Boolean).join(' · '));
    button.setAttribute('aria-current',String(item===selected));
    button.onclick=()=>{selected=item;list();};
    return button;
  }));
  $('result-count').textContent=matches.length+' 条匹配 / 共 '+source.length+' 条 · '+(page+1)+' / '+pages+' 页';
  $('prev').disabled=!page;
  $('next').disabled=page+1>=pages;
  detail();
}
function detail(){
  const data=entry();
  $('message-title').textContent=selected?[selected.id,selected.scenario ?? selected.stage,selected.situation ?? selected.buyer].join(' · '):'未找到匹配内容';
  $('message').textContent=current();
  $('copy').disabled=!selected;
  $('feedback').hidden=!selected;
  const versionSelect=$('feedback').elements.version;
  const prior=versionSelect.value;
  const usedVersions=data.versions.filter(item=>item.adoptedAt);
  versionSelect.replaceChildren(option('base','原版'),...usedVersions.map((item,i)=>option(item.id,'测试版 '+(i+1))));
  versionSelect.value=[...versionSelect.options].some(item=>item.value===prior)?prior:data.active ?? 'base';
  const area=$('versions');
  area.replaceChildren();
  if(!selected) return;
  const profile=node('p', state.grokEnabled?'Grok 自动优化已启用。':'正在等待可用的 Grok 配置，仍可积累真实反馈。');
  area.append(profile);
  if(data.attempt?.failed) area.append(node('p','最近一次 Grok 优化未完成。服务将在冷却期后重试。'));
  for(const [i,key] of ['base',...usedVersions.map(item=>item.id)].entries()){
    const batches=data.feedback.filter(item=>item.version===key);
    if(!batches.length) continue;
    const totals=['used','replies','qualified'].map(field=>batches.reduce((sum,item)=>sum+item[field],0));
    area.append(node('p',(i?'测试版 '+i:'原版')+' · 使用 '+totals[0]+' · 有效回复 '+totals[1]+' · 合格询盘 '+totals[2]+' · 询盘率 '+(100*totals[2]/totals[0]).toFixed(1)+'%'));
  }
  for(const version of data.versions.slice().reverse()){
    const card=node('div','');
    card.className='version';
    const status=version.adoptedAt?'试用版本':version.dismissedAt?'已放弃版本':'待业务审核';
    card.append(node('strong',status),node('p',version.causes),node('pre',version.plan),node('p',version.checkpoint));
    if(!version.adoptedAt && !version.dismissedAt){
      for(const [action,caption] of [['sales-adopt','采用为测试版本'],['sales-dismiss','放弃这版']]){
        const button=node('button',caption);
        button.onclick=()=>submit(action,{id:selected.id,version:version.id}).catch(report);
        card.append(button);
      }
    }
    area.append(card);
  }
}
const report=error=>{$('status').textContent=error.message;};
async function refresh(){
  const response=await fetch('/api/state');
  if(!response.ok) throw Error('无法读取工作区');
  state=await response.json();
  detail();
}
async function submit(action,values){
  const response=await fetch('/api/actions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...values})});
  const result=await response.json();
  if(!response.ok) throw Error(result.error);
  state=result;
  detail();
  $('status').textContent='已保存。';
}
$('mode').onchange=()=>{page=0;filters();list();};
for(const id of ['search','topic','buyer','angle']) $(id).oninput=()=>{page=0;list();};
$('prev').onclick=()=>{page--;list();};
$('next').onclick=()=>{page++;list();};
$('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(current());$('status').textContent='已复制。';}catch(error){report(error);}
};
$('feedback').onsubmit=async event=>{
  event.preventDefault();
  const values=Object.fromEntries(new FormData(event.currentTarget));
  for(const key of ['used','replies','qualified']) values[key]=Number(values[key]);
  try {
    await submit('sales-feedback',{id:selected.id,...values});
    for(const field of ['batch','used','replies','qualified']) $('feedback').elements[field].value='';
  } catch(error){report(error);}
};
filters();
list();
refresh().catch(report);
const updates=new EventSource('/api/events');
updates.addEventListener('change',()=>refresh().catch(report));
