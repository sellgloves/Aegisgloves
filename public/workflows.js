// IDs are stable because tasks retain their workflow revision after assignment.
// Revision 9: add min input/output schemas, success rules, and auto-handoff triggers
// so every role can run and cycle without breaking existing workflowFor() callers.
export const workflowRevision = 9;

/**
 * role definition
 * - steps: checklist shown in UI
 * - handoff: default downstream role id (or 'ceo')
 * - approval: result needs CEO approval before handoff / external action
 * - input: minimum fields required to start
 * - output: structured fields the executor must produce
 * - success: when the task may be marked succeeded
 * - onSuccess: auto-create downstream task(s) or notify after success
 */
const role = (steps, handoff, approval = false, extra = {}) => ({
  steps,
  handoff,
  approval,
  input: extra.input || [],
  output: extra.output || [],
  success: extra.success || '',
  onSuccess: extra.onSuccess || null,
});

export const workflows = {
  // —— 经营管理 ——
  hr: role(
    ["北京时间 10:30 核对当天岗位派单","抽检真实成果凭证并记录发现","把异常交给责任人，汇总核对结果"],
    'ceo',
    false,
    {
      input: ['date', 'orgId'],
      output: ['dispatchCoverage', 'spotCheckFindings', 'exceptions', 'scoreDraftRef'],
      success: '派单覆盖已核对，抽检与异常已记录，可提交 CEO 查阅',
    }
  ),

  lead: role(
    ["制定目标市场、客户画像和渠道目标","派单并复核跨岗交接、漏斗、质量、预算及异常","汇总经营结果和改进措施，提交 CEO 查阅"],
    'ceo',
    false,
    {
      input: ['orgId', 'period'],
      output: ['planSummary', 'funnelSnapshot', 'qualityNotes', 'budgetNotes', 'actions'],
      success: '计划与异常已汇总，改进动作已列出',
    }
  ),

  expansion: role(
    ["筹建权限与预算核查","岗位与资源配置","开业验收与经营档案"],
    'ceo',
    true,
    {
      input: ['grantId', 'branchName', 'business', 'market', 'budget'],
      output: ['configSnapshot', 'rolesCreated', 'openChecklist', 'status'],
      success: '授权范围内配置完成，开业检查项已填写，待 CEO 确认启用',
    }
  ),

  engineer: role(
    ["需求与故障定位","开发与测试验证","变更说明与回滚方案"],
    'ceo',
    true,
    {
      input: ['ticketType', 'description'],
      output: ['rootCause', 'changeSet', 'testResult', 'rollback'],
      success: '变更已验证，说明与回滚方案齐全，待审批后部署',
    }
  ),

  finance: role(
    ["费用归集与对账","投入产出与预算分析","费用报表与预警清单"],
    'ceo',
    false,
    {
      input: ['orgId', 'period'],
      output: ['costTotal', 'byRole', 'budgetUsage', 'alerts', 'reportRef'],
      success: '费用已归集，预算使用与预警已生成',
    }
  ),

  // —— 企业研究（主业务上游）——
  customs: role(
    ["按七渠道查找目标企业","核验官网与跨渠道去重","候选企业及渠道证据清单"],
    'research',
    false,
    {
      input: ['market', 'category', 'channel'],
      output: ['candidates'],
      success: '至少 1 条候选且每条含可追溯来源与官网/身份，已去重',
      onSuccess: {
        create: 'research',
        perItem: true,
        map: {
          companyName: 'name',
          companyUrl: 'url',
          sourceChannel: 'channel',
          evidence: 'evidence',
        },
      },
    }
  ),

  research: role(
    ["官网与经营范围核验","产品渠道与 OEM 匹配","企业背调报告"],
    'contacts',
    false,
    {
      input: ['companyName', 'companyUrl'],
      output: [
        'companyName',
        'companyUrl',
        'verdict',
        'riskLevel',
        'findings',
        'evidence',
        'nextAction',
      ],
      success: 'verdict 与 riskLevel 已给出且有 evidence；仅 recommend/conditional 可交接',
      onSuccess: {
        create: 'contacts',
        when: { verdict: ['recommend', 'conditional'] },
        map: {
          companyName: 'companyName',
          companyUrl: 'companyUrl',
          researchVerdict: 'verdict',
          researchEvidence: 'evidence',
        },
      },
    }
  ),

  contacts: role(
    ["采购岗位筛选","商务联系方式与来源核验","合规商务联系人清单"],
    'sales',
    false,
    {
      input: ['companyName', 'companyUrl'],
      output: ['contacts'],
      success: '至少 1 个联系人含岗位、渠道、来源；未验证不得标 verified',
      onSuccess: {
        create: 'sales',
        when: { hasVerifiedOrListedContact: true },
        map: {
          companyName: 'companyName',
          companyUrl: 'companyUrl',
          contactList: 'contacts',
        },
      },
    }
  ),

  // —— 销售与跟单 ——
  sales: role(
    ["核实目标企业、采购联系人及各渠道的联系许可","执行开发信、业务邮件、社媒询盘及已授权 WhatsApp 跟进，按询盘在 Figma 维护并选用英文产品目录","在 CRM 记录沟通结果、下次跟进及高意向交接"],
    'follow',
    true,
    {
      input: ['companyName', 'contactList'],
      output: [
        'draftType',
        'subject',
        'body',
        'permissionStatus',
        'crmNote',
        'intentLevel',
        'nextFollowAt',
      ],
      success: '草稿完整；permissionStatus 已标明；中高意向才交接跟单',
      onSuccess: {
        create: 'follow',
        when: { intentLevel: ['high', 'medium'] },
        afterApproval: true,
        map: {
          companyName: 'companyName',
          companyUrl: 'companyUrl',
          intentLevel: 'intentLevel',
          intentEvidence: 'intentEvidence',
          permissionStatus: 'permissionStatus',
          crmNote: 'crmNote',
          nextFollowAt: 'nextFollowAt',
        },
      },
    }
  ),

  follow: role(
    ["目录样品与报价整理","交付节点跟进","CRM 跟单记录"],
    'lead',
    false,
    {
      input: ['companyName', 'crmNote'],
      output: ['stage', 'sampleOrQuote', 'nextAction', 'riskFlags', 'crmUpdate'],
      success: '阶段与下次动作已更新并写回 CRM',
      onSuccess: { notify: 'lead' },
    }
  ),

  // —— 情报与品牌 ——
  intel: role(
    ["竞品渠道与展会采集","信号去重与来源核验","市场情报简报"],
    'lead',
    false,
    {
      input: ['market', 'category', 'period'],
      output: ['items', 'summary', 'businessImpact'],
      success: '至少 1 条情报含来源，并说明业务影响',
      onSuccess: { notify: 'lead' },
    }
  ),

  design: role(
    ["产品素材与授权核查","图片与视频制稿","可审阅素材包"],
    'social',
    true,
    {
      input: ['productRefs', 'usage'],
      output: ['assets', 'licenseCheck', 'version'],
      success: '素材版本与使用权已确认，可进入排期',
      onSuccess: {
        create: 'social',
        afterApproval: true,
        map: { assets: 'assets', version: 'version' },
      },
    }
  ),

  social: role(
    ["确认渠道、选题与产品素材使用权","使用 HyperFrames 制作并检查视频，或核查其他素材版本","已审批手机发布排期"],
    'mobile',
    true,
    {
      input: ['channel', 'assets'],
      output: ['schedule', 'copy', 'assetVersion', 'account'],
      success: '排期含账号、素材版本与时间，待审批后下发手机',
      onSuccess: {
        create: 'mobile',
        afterApproval: true,
        map: {
          schedule: 'schedule',
          assetVersion: 'assetVersion',
          account: 'account',
        },
      },
    }
  ),

  mobile: role(
    ["设备账号与排期确认","授权素材或草稿就绪","模拟回执与异常记录"],
    'ceo',
    true,
    {
      input: ['schedule', 'account', 'assetVersion'],
      output: ['deviceStatus', 'publishStatus', 'receipt', 'error'],
      success: '有明确回执或失败原因，不虚报成功',
    }
  ),

  'site-seo': role(
    ["核查首页、守备手套页和击球手套页的抓取、规范地址及索引信号","核对美国搜索及询盘证据，起草或复验一项 SEO／GEO 优化","提交带网址、前后对照和验收指标的优化记录"],
    'lead',
    false,
    {
      input: ['urls', 'period'],
      output: ['findings', 'changeProposal', 'metrics', 'evidence'],
      success: '有具体网址与可验收指标，不编造排名',
      onSuccess: { notify: 'lead' },
    }
  ),

  'eu-plan': role(
    ["核对德语市场需求","草拟本地化内容","德语内容简报"],
    'ceo',
    false,
    {
      input: ['market', 'productFocus'],
      output: ['brief', 'drafts', 'notes'],
      success: '简报与草稿已产出，可交 CEO 或本地负责人',
    }
  ),
};

export const workflowFor = (id) =>
  workflows[id === 'eu-lead' ? 'expansion' : id] ?? null;

/** Human-readable handoff gates (UI + validation messages) */
export const handoffRequirements = {
  customs: '候选企业已跨渠道去重，并附可追溯的首次来源与官网。',
  research: '已给出 verdict/riskLevel，推荐或有条件推荐才可交联系人岗；证据可点开。',
  contacts: '已核验商务身份和来源。不得编造邮箱/电话；联系许可由业务员检查。',
  sales: '仅移交已确认意向的沟通结果、客户需求和下一步；主动外发须 CEO 审批。',
  follow: 'CRM 已记录样品、报价、节点和待处理风险。',
  intel: '情报附可追溯来源，并说明业务影响。',
  design: '已确认素材版本、使用权和产品信息。',
  social: '移交经审批的发布排期：账号、素材版本、时间；视频含必要规格。',
  mobile: '发布结果以平台回执或经核验链接为准，失败须写明原因。',
  'site-seo': '提交受影响网址、证据、优先级和验收口径。',
  hr: '派单与抽检记录完整，异常已指向责任人。',
  lead: '经营摘要与改进动作可执行，不编造转化数字。',
  finance: '费用与预算口径一致，预警可追溯到任务/岗位。',
  expansion: '在授权范围内完成配置，超出项已升级 CEO。',
  engineer: '变更、测试与回滚说明齐全后再请求部署。',
};

/**
 * Grok job templates. Strict: no inventing contacts, prices, certifications, or sends.
 */
export const grokPlans = {
  acquisition: {
    role: 'customs',
    name: '七渠道候选线索初筛',
    search: true,
    instructions:
      'Apply the target customer criteria to the selected channel. Find or summarize candidate companies only from public or supplied authorized evidence. Include an official company URL and evidence for each. For WhatsApp review supplied anonymized inbound evidence only; never look up personal numbers. For Google Maps use independently verifiable official company sites; do not extract map listings. Indicate when the licensed customs source was not supplied.',
  },
  research: {
    role: 'research',
    name: '企业背调草稿',
    search: true,
    instructions:
      'For the given company name and URL: check subject authenticity signals, product/OEM fit for US sports gloves, and obvious risks. Output verdict (recommend|conditional|reject), riskLevel (low|medium|high), short findings, and official source URLs. Label every unverified claim. Do not invent registrations, certifications, or clients.',
  },
  contacts: {
    role: 'contacts',
    name: '采购角色与渠道核验建议',
    search: true,
    instructions:
      'Identify relevant procurement roles and publicly listed business contact channels backed by the supplied or primary sources. Do not guess email addresses, find private contacts, claim outreach consent, or mark a contact verified without a source.',
  },
  email: {
    role: 'sales',
    name: '开发信与业务邮件草稿',
    instructions:
      'Draft a personalized English B2B email based on verified details only. Include a subject and a single next step. Flag missing outreach permission and opt-out handling for review. Do not send or invent product, price, MOQ, lead time, or certification claims.',
  },
  whatsapp: {
    role: 'sales',
    name: 'WhatsApp 回复与跟进草稿',
    instructions:
      'Draft a short English reply for an authorized business conversation, plus internal next steps. For new outreach, require opt-in evidence and approved template where needed. Escalate price, payment, lead-time commitments and complaints to human.',
  },
  social: {
    role: 'social',
    name: '社媒帖子与发布草稿',
    instructions:
      'Create an English company post for the named platform with a procurement call to action and a tracking suggestion. For video, include a short shot list, on-screen copy and cover text. Use only confirmed public product claims. Note required approval. Do not publish.',
  },
  geo: {
    role: 'site-seo',
    name: 'SEO／GEO 优化建议',
    instructions:
      'Prioritize fixes for the provided verified page or search evidence. Give page-level changes and tests. Distinguish actual search observations from ideas. Never invent rankings or AI citations.',
  },
  traffic: {
    role: 'site-seo',
    name: '独立站访客月报解读',
    automatic: true,
    instructions:
      'Summarize the closed-month metrics. Distinguish GA4 visitors and sessions from Bing impressions and clicks. State every absent source or data limitation, and propose one page or attribution improvement.',
  },
  operations: {
    role: 'lead',
    name: '外贸运营周报解读',
    automatic: true,
    instructions:
      'Summarize the provided weekly counts, flag operational bottlenecks and propose corrective actions. Do not assume missing counts are zero or invent customer outcomes.',
  },
};

export const leadChannels = [
  'Facebook',
  'WhatsApp',
  'Instagram',
  'LinkedIn',
  '海关数据',
  '展会信息',
  'Google 地图',
];

/** Validate minimal input before starting a task. Returns missing field names. */
export function missingInput(roleId, payload = {}) {
  const wf = workflowFor(roleId);
  if (!wf) return ['role'];
  return (wf.input || []).filter((key) => {
    const v = payload[key];
    return v === undefined || v === null || v === '' || (Array.isArray(v) && v.length === 0);
  });
}

/** Whether onSuccess should fire for a given output object. */
export function shouldHandoff(roleId, output = {}, plan = workflowFor(roleId)?.onSuccess) {
  if (!plan) return false;
  if (roleId === 'research' && (!output.companyName || !isCompanyUrl(output.companyUrl) ||
    !['low', 'medium', 'high'].includes(output.riskLevel) || !output.evidence?.some?.(value => typeof value === 'string' && value.trim()))) return false;
  if (roleId === 'sales' && (typeof output.intentEvidence !== 'string' || !output.intentEvidence.trim())) return false;
  if (roleId === 'design' && (!Array.isArray(output.assets) || !output.assets.length || !output.version || !output.licenseCheck)) return false;
  if (roleId === 'social' && (!output.schedule || !output.assetVersion || !output.account)) return false;
  const when = plan.when;
  if (!when) return true;
  if (when.verdict && !when.verdict.includes(output.verdict)) return false;
  if (when.intentLevel && !when.intentLevel.includes(output.intentLevel)) return false;
  if (when.hasVerifiedOrListedContact) {
    const list = output.contacts || output.contactList || [];
    if (!Array.isArray(list) || !list.some(hasListedContact)) return false;
  }
  return true;
}

export function isCompanyUrl(value) {
  if (typeof value !== 'string') return false;
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) && url.hostname.includes('.') && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function hasListedContact(contact) {
  return Boolean(contact && ['name','title','channel','value','source'].every(key =>
    typeof contact[key] === 'string' && contact[key].trim()) && isCompanyUrl(contact.source));
}
