// Replace bracketed fields using verified information before contacting a buyer.
export const buyers=[
  ['品牌采购','sports glove brand','a new seasonal range','fit, appearance and packaging'],
  ['进口商','sporting goods importer','an import assortment','documentation, pack configuration and delivery planning'],
  ['批发分销商','wholesale distributor','a multi-customer assortment','size coverage, case packs and reorder planning'],
  ['零售自有品牌','private-label retailer','an own-label range','packaging language, labels and shelf-ready presentation'],
  ['电商卖家','e-commerce seller','an online glove range','variation setup, pack dimensions and product specifications'],
];
export const scenarios=[
  ['新品/换季','Seasonal range planning','If your team is working on [Season] buying, I can share a short OEM brief organized by intended sport and customer segment.'],
  ['产品线补充','A gap in the glove assortment','I noticed [Verified Product Line] in your assortment. Does [Glove Category] fit an area you are evaluating?'],
  ['备用供应商','Backup supplier evaluation','If you are qualifying a second supplier for [Glove Category], I can outline what we would need to prepare a comparable proposal.'],
  ['自有品牌','Private-label development','I’m reaching out about OEM support for [Glove Category] under your own brand, from the initial brief through sample review.'],
  ['现款改版','Existing design update','If you are revising an existing glove, we can start with the parts your team wants to keep and the changes you need to evaluate.'],
  ['试单验证','Pilot assortment option','If your team is evaluating a new glove category, I can help define a small initial assortment for review. Quantities would be confirmed from the spec.'],
  ['供应商准入','Supplier qualification','If your sourcing team is opening supplier reviews, I can map our proposal to your vendor questionnaire and flag items that need confirmation.'],
  ['展会前触达','Pre-show sourcing discussion','I saw your company listed in [Verified Event Directory]. If gloves are on your sourcing agenda, I can send a one-page introduction before the show.'],
  ['新市场上架','New-market launch','I saw [Verified Company Announcement]. If your team is adapting a glove range for [Market], I can prepare a brief around your requirements.'],
  ['采购计划调研','Sourcing plan check-in','I’m checking whether [Glove Category] is part of your next sourcing window. I can provide a concise starting point for supplier comparison.'],
];
export const angles=[
  ['样品开发','Sample review','We can start with a sample checklist covering hand feel, fit, seam placement and your priority checks.'],
  ['材料与结构','Materials and construction','I can organize a materials and construction comparison around the intended use and the trade-offs your team wants to review.'],
  ['报价可比性','Comparable quotes','I can prepare a quote checklist covering specification, quantity tiers, packaging and trade terms so your team can compare options on the same basis.'],
  ['质量核验','Quality checkpoints','I can prepare a proposed inspection checklist with your acceptance criteria and the evidence needed at each stage.'],
  ['包装定制','Packaging options','I can outline label and packaging choices, with confirmation points for artwork, dimensions and any market-specific requirements.'],
];
const approaches=[
  ['发一页资料','Would a one-page overview be useful for your review?'],
  ['确认优先规格','Which glove type or specification should I use to make the first comparison relevant?'],
  ['确认采购窗口','Is this on your sourcing calendar? A target month is enough for me to suggest the next step.'],
  ['确认负责人','If another colleague covers this category, could you point me to the right team or public buying inbox?'],
];

export const templates=scenarios.flatMap(([scenario,subject,intro],si)=>buyers.flatMap(([buyer,description,program,concerns],bi)=>
  angles.flatMap(([angle,topic,detail],ai)=>approaches.map(([approach,ask],ci)=>({
    id:'DEV-'+String(si*100+bi*20+ai*4+ci+1).padStart(4,'0'),scenario,buyer,angle,approach,
    subject:subject+' | '+(ci===0?topic:ci===1?'[Glove Category]':ci===2?'[Season] sourcing':'[Company] buying team'),
    body:[
      'Hi [First Name],',
      'I’m [Sender Name] with [Our Company]. '+intro,
      'When working with your team as '+(bi===4?'an ':'a ')+description+' on '+program+', I would frame the first discussion around '+concerns+'. '+detail,
      ask,
      'Best,\n[Sender Name]\n[Our Company] | [Business Contact]',
      'If this is outside your remit or you prefer no further emails, a brief reply is enough.',
    ].join('\n\n'),
  })))));

export const scripts=[
  ['初次接触','简短介绍','Hi [Name], I’m [Sender] from [Company]. We develop OEM sports gloves. Is [Category] part of your current range review?'],
  ['初次接触','确认负责人','Who handles sourcing for [Category]? A team inbox is fine if that is your preferred route.'],
  ['初次接触','转到邮件','If useful, I can send a one-page overview to your business inbox. Which address would you prefer?'],
  ['初次接触','客户主动咨询','Thanks for contacting us. Which sport and use case should we build the recommendation around?'],
  ['需求确认','用途与市场','Who will use the glove, and in which market will it be sold? That helps us propose the right construction.'],
  ['需求确认','数量与尺码','What quantity range and size mix should we use for the first estimate? An approximate range is fine.'],
  ['需求确认','目标日期','When do you need samples approved and when does the order need to arrive?'],
  ['需求确认','现有痛点','What would you most like to improve on your current glove: fit, grip, durability, comfort or something else?'],
  ['需求确认','复述与核对','My understanding is [Use], [Quantity Range] and [Target Date]. Did I miss anything that affects the specification?'],
  ['需求确认','客观标准','Do you have a test method, limit or reference sample we should use to evaluate [Requirement]?'],
  ['报价与样品','先确认口径','I can prepare a comparable quote once we confirm the specification, quantity, packaging and delivery terms.'],
  ['报价与样品','价格异议','Which part needs to change for the proposal to work: unit cost, total landed cost, or order size? I can review the options with our team.'],
  ['报价与样品','MOQ 异议','Which sizes and colors matter most for your first test? We can review a narrower mix and confirm the feasible minimum.'],
  ['报价与样品','样品启动','Before we start, please confirm the reference size, intended use and your sample acceptance criteria. Then I can confirm the next steps.'],
  ['报价与样品','样品反馈','How did the sample perform on fit, grip and comfort? Which change would have the greatest impact on your approval?'],
  ['报价与样品','交期确认','I’ll check the production and transit assumptions with our team and confirm the schedule in writing.'],
  ['报价与样品','认证或测试','Which standard, revision and market do you need? I’ll verify which documents cover the specific model before responding.'],
  ['异议处理','已有供应商','Understood. Would a backup option for one category be useful, or would you prefer that I close the inquiry?'],
  ['异议处理','暂不采购','Thanks for letting me know. Would you like me to check back in [Month], or should I close the conversation for now?'],
  ['异议处理','担心品质','What failed or varied in your previous orders? I can check what we can measure and document against your acceptance limits.'],
  ['异议处理','客户压价','I can review alternatives around material, packaging and order mix. Which requirements are fixed for your team?'],
  ['异议处理','付款条件','I’ll take your proposed terms to our authorized team and confirm what we can offer in writing.'],
  ['跟进与收尾','一次具体跟进','Following up on [Topic]. Is the next step a specification review, a sample, or a check-in later this season?'],
  ['跟进与收尾','报价后确认','Did the proposal cover the quantities and terms you need to compare? If one point is holding up review, I can clarify it.'],
  ['跟进与收尾','没有回复收尾','I’ll close this thread for now. If [Category] comes up later, you are welcome to reply and I’ll pick it up from here.'],
  ['跟进与收尾','明确拒绝或退订','Understood. I’ll close the outreach and update our contact records.'],
  ['交接与售后','高意向交接','I’m connecting you with [Colleague], who will coordinate [Sample or Quote]. We agreed on [Requirements] and the next update by [Date].'],
  ['交接与售后','处理质量投诉','Thank you for flagging this. Could you share the order or lot reference and a photo of the issue? I’ll log it and confirm the next update.'],
  ['交接与售后','交付变更','The schedule may be affected by [Verified Issue]. I’ll confirm the impact and available options with our team by [Date].'],
  ['交接与售后','到货回访','Did the shipment arrive as expected? I’d like to record any product or packing feedback before your next purchase cycle.'],
].map(([stage,situation,body],i)=>({id:'TALK-'+String(i+1).padStart(3,'0'),stage,situation,body}));
