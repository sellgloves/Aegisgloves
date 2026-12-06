// IDs are stable because tasks retain their workflow revision after assignment.
export const workflowRevision=8;
const role=(steps,handoff,approval=false)=>({steps,handoff,approval});
export const workflows={
  hr:role(['北京时间 10:30 核对当天岗位派单','抽检真实成果凭证并记录发现','把异常交给责任人，汇总核对结果'],'ceo'),
  lead:role(['制定目标市场、客户画像和渠道目标','派单并复核跨岗交接、漏斗、质量、预算及异常','汇总经营结果和改进措施，提交 CEO 查阅'],'ceo'),
  customs:role(['按七渠道查找目标企业','核验官网与跨渠道去重','候选企业及渠道证据清单'],'research'),
  research:role(['官网与经营范围核验','产品渠道与 OEM 匹配','企业背调报告'],'contacts'),
  contacts:role(['采购岗位筛选','商务联系方式与来源核验','合规商务联系人清单'],'sales'),
  sales:role(['核实目标企业、采购联系人及各渠道的联系许可','执行开发信、业务邮件、社媒询盘及已授权 WhatsApp 跟进，按询盘在 Figma 维护并选用英文产品目录','在 CRM 记录沟通结果、下次跟进及高意向交接'],'follow',true),
  follow:role(['目录样品与报价整理','交付节点跟进','CRM 跟单记录'],'lead'),
  intel:role(['竞品渠道与展会采集','信号去重与来源核验','市场情报简报'],'lead'),
  design:role(['产品素材与授权核查','图片与视频制稿','可审阅素材包'],'social',true),
  social:role(['确认渠道、选题与产品素材使用权','使用 HyperFrames 制作并检查视频，或核查其他素材版本','已审批手机发布排期'],'mobile',true),
  'site-seo':role(['核查首页、守备手套页和击球手套页的抓取、规范地址及索引信号','核对美国搜索及询盘证据，起草或复验一项 SEO／GEO 优化','提交带网址、前后对照和验收指标的优化记录'],'lead'),
  expansion:role(['筹建权限与预算核查','岗位与资源配置','开业验收与经营档案'],'ceo',true),
  mobile:role(['设备账号与排期确认','授权素材或草稿就绪','模拟回执与异常记录'],'ceo',true),
  engineer:role(['需求与故障定位','开发与测试验证','变更说明与回滚方案'],'ceo',true),
  finance:role(['费用归集与对账','投入产出与预算分析','费用报表与预警清单'],'ceo'),
  'eu-plan':role(['核对德语市场需求','草拟本地化内容','德语内容简报'],'ceo'),
};
export const workflowFor=id=>workflows[id==='eu-lead'?'expansion':id] ?? null;

export const handoffRequirements={
  customs:'候选企业已跨渠道去重，并附可追溯的首次来源。',
  research:'企业已通过目标市场与产品匹配核验。',
  contacts:'已核验商务身份和来源。联系许可由业务员另行检查。',
  sales:'仅移交已确认的高意向询盘、客户需求和下一步。',
  follow:'CRM 已记录样品、报价、节点和待处理风险。',
  intel:'情报附可追溯来源，并说明业务影响。',
  design:'已确认素材版本、使用权和产品信息。',
  social:'移交经审批的手机发布排期，包含账号、素材版本和时间。视频另附 MP4、封面、平台尺寸及素材来源。',
  'site-seo':'提交受影响网址、证据、优先级和验收口径。技术工程师执行经授权的网站发布，外贸总监复核结果。',
};

export const grokPlans={
  acquisition:{role:'customs',name:'七渠道候选线索初筛',search:true,
    instructions:'Apply the target customer criteria to the selected channel. Find or summarize candidate companies only from public or supplied authorized evidence. Include an official company URL and evidence for each. For WhatsApp review supplied anonymized inbound evidence only; never look up personal numbers. For Google Maps use independently verifiable official company sites; do not extract map listings. Indicate when the licensed customs source was not supplied.'},
  research:{role:'research',name:'企业背调草稿',search:true,
    instructions:'Check product fit, company type, market and OEM relevance for the provided company domain. Record official source URLs and label unverified claims.'},
  contacts:{role:'contacts',name:'采购角色与渠道核验建议',search:true,
    instructions:'Identify relevant procurement roles and publicly listed business contact channels backed by the supplied or primary sources. Do not guess email addresses, find private contacts, claim outreach consent, or mark a contact verified.'},
  email:{role:'sales',name:'开发信与业务邮件草稿',
    instructions:'Draft a personalized English B2B email based on verified details. Include a subject and a single next step. Flag missing outreach permission and opt-out handling for review. Do not send or invent product, price, or certification claims.'},
  whatsapp:{role:'sales',name:'WhatsApp 回复与跟进草稿',
    instructions:'Draft a short English reply for an authorized business conversation, plus internal next steps. For a new outreach ask for opt-in evidence and approved template where required. Escalate price, payment, lead-time commitments and complaints.'},
  social:{role:'social',name:'社媒帖子与发布草稿',
    instructions:'Create an English company post for the named platform with a procurement call to action and a tracking suggestion. For a video request, include a short shot list, on-screen copy and a cover text for the HyperFrames draft. Use only confirmed public product claims and note needed approval. Do not publish.'},
  geo:{role:'site-seo',name:'SEO／GEO 优化建议',
    instructions:'Prioritize fixes for the provided verified page or search evidence. Give page-level changes and tests. Distinguish actual search observations from ideas and never invent rankings or AI citations.'},
  traffic:{role:'site-seo',name:'独立站访客月报解读',automatic:true,
    instructions:'Summarize the closed-month metrics. Distinguish GA4 visitors and sessions from Bing impressions and clicks. State every absent source, affordability or data limitations, and propose one page or attribution improvement.'},
  operations:{role:'lead',name:'外贸运营周报解读',automatic:true,
    instructions:'Summarize the provided weekly counts, flag operational bottlenecks and propose corrective actions. Do not assume missing counts are zero or invent customer outcomes.'},
};

export const leadChannels=['Facebook','WhatsApp','Instagram','LinkedIn','海关数据','展会信息','Google 地图'];
