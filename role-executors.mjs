/**
 * Minimum viable executors for the first business cycle:
 * research → contacts → sales → follow
 *
 * Design goals:
 * - Always return structured output matching workflows.js schemas
 * - Work without Grok (deterministic scaffold) so the loop can run offline
 * - Optionally accept a grokDraft string to enrich findings/body
 * - Never invent verified emails, prices, certifications, or claim external send succeeded
 */

import { hasListedContact, isCompanyUrl } from './public/workflows.js';

const WAVE = new Set(['research', 'contacts', 'sales', 'follow']);

export function canExecuteRole(roleId) {
  return WAVE.has(roleId);
}

/** research: OEM supplier-style vetting scaffold */
export function executeResearch(task, options = {}) {
  const input = task.input ?? {};
  const name = input.companyName;
  const url = input.companyUrl || '';
  const hasUrl = isCompanyUrl(url);
  const verdict = hasUrl ? 'conditional' : 'reject';
  const riskLevel = hasUrl ? 'medium' : 'high';

  const findings = [
    hasUrl ? `已提供官网候选：${url}` : '未提供可核验官网，主体真实性待补证',
    `产品场景按运动手套 OEM/ODM（美国市场）做匹配假设，需人工确认实际品类`,
    options.grokText ? `模型补充：${String(options.grokText).slice(0, 400)}` : '未调用模型；本结果为可循环最小骨架，供下游联系人岗继续',
  ];

  const evidence = [
    hasUrl ? url : '缺少官网',
    input.researchEvidence || input.evidence || '上游线索或手工指派',
  ].flat();

  const output = {
    companyName: name,
    companyUrl: url,
    verdict,
    riskLevel,
    findings,
    evidence,
    nextAction:
      verdict === 'reject'
        ? '不建议进入联系人核验，请补充主体证据后重跑'
        : '进入采购联系人核验；请业务侧确认 OEM 匹配与合规材料',
  };

  const lines = [
    `主体与官网：${hasUrl ? url : '待补'}`,
    `OEM/市场匹配：条件性判断（${verdict}）`,
    `风险：${riskLevel}；要点：${findings[0]}`,
    `结论：${verdict} — ${output.nextAction}`,
  ];

  return {
    output,
    evidence: `背调骨架 · ${name} · ${verdict}/${riskLevel}`,
    stepLines: lines,
  };
}

/** contacts: public role channels only, never mark verified without source */
export function executeContacts(task, options = {}) {
  const input = task.input ?? {};
  const name = input.companyName;
  const url = input.companyUrl || '';

  const contacts = (Array.isArray(input.contactList) ? input.contactList : [])
    .filter(hasListedContact).map(({name,title,channel,value,source})=>({name,title,channel,value,source,verified:false}));
  if (options.grokText && contacts.length) {
    contacts[0].notes = String(options.grokText).slice(0, 300);
  }

  const output = {
    companyName: name,
    companyUrl: url,
    contacts,
  };

  const lines = [
    `岗位筛选：采购/寻源相关角色（公开信息）`,
    `联系渠道：仅记录公开来源，未验证邮箱/电话`,
    `清单 ${contacts.length} 条；verified 全部为 false，待人工或授权数据服务确认`,
  ];

  return {
    output,
    evidence: `联系人骨架 · ${name} · ${contacts.length} 条未验证公开渠道`,
    stepLines: lines,
  };
}

/** sales: draft only, never send; permission unknown by default */
export function executeSales(task, options = {}) {
  const input = task.input ?? {};
  const name = input.companyName;
  const list = input.contactList || input.contacts || [];
  const who = list[0]?.title || list[0]?.name || 'Purchasing team';

  const subject = `OEM sports gloves capability intro — ${name}`;
  const body = [
    `Hello ${who},`,
    ``,
    `We manufacture sports gloves (OEM/ODM) and work with US-facing buyers on custom specs.`,
    `If you are open to it, I can share a short capability sheet and sample policy — no pricing commitment in this note.`,
    ``,
    `Could you point me to the right sourcing contact, or confirm the best channel for product inquiries?`,
    ``,
    `Best regards`,
  ].join('\n');

  const intentEvidence = input.intentEvidence || '';
  const intentLevel = intentEvidence && ['low','medium','high'].includes(input.intentLevel) ? input.intentLevel : 'unknown';
  const output = {
    companyName: name,
    companyUrl: input.companyUrl || '',
    draftType: 'email',
    subject,
    body: options.grokText ? String(options.grokText).slice(0, 2000) : body,
    permissionStatus: 'unknown',
    crmNote: `草稿已生成，待确认联系许可与退订规则后再外发。对象：${name}`,
    intentLevel,
    intentEvidence,
    nextFollowAt: new Date(Date.now() + 3 * 86400000).toISOString(),
  };

  const lines = [
    `许可检查：permissionStatus=unknown（需人工确认）`,
    `草稿类型：email；主题已生成`,
    `客户意向：${intentLevel}；已准备候选跟进窗口，草稿未发送`,
  ];

  return {
    output,
    evidence: `开发信草稿 · ${name} · 未发送 · 许可未知`,
    stepLines: lines,
  };
}

/** follow: advance CRM stage scaffold */
export function executeFollow(task, options = {}) {
  const input = task.input ?? {};
  const name = input.companyName;
  const intent = input.intentLevel || 'unknown';

  const output = {
    companyName: name,
    stage: intent === 'high' ? 'sample_discussion' : 'qualified_followup',
    sampleOrQuote: '待确认样品需求/规格；报价未生成',
    nextAction: '在许可齐全后跟进样品意向，并更新 CRM 节点',
    riskFlags: input.permissionStatus !== 'granted' ? ['missing_permission'] : [],
    crmUpdate: input.crmNote || `跟进任务已建立（${intent}）`,
  };

  if (options.grokText) {
    output.crmUpdate += ' | ' + String(options.grokText).slice(0, 200);
  }

  const lines = [
    `样品/报价：${output.sampleOrQuote}`,
    `节点跟进：stage=${output.stage}`,
    `CRM：${output.crmUpdate}`,
  ];

  return {
    output,
    evidence: `跟进骨架 · ${name} · ${output.stage}`,
    stepLines: lines,
  };
}

export function executeRole(roleId, task, options = {}) {
  switch (roleId) {
    case 'research':
      return executeResearch(task, options);
    case 'contacts':
      return executeContacts(task, options);
    case 'sales':
      return executeSales(task, options);
    case 'follow':
      return executeFollow(task, options);
    default:
      return null;
  }
}
