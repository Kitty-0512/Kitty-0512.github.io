// Account screenshots are kept with the case they document. The five job
// descriptions are the owner's target roles and live in the About panel.
const evidenceGroups = [
  {
    target: 'yuncai', title: '实习期间接触的系统界面', intro: '以下为智能报告生成系统 V1.0 交付资料中的界面截图，展示实习期间参与测试的功能模块。',
    items: [
      ['yuncai-report.png', '智能报告｜类型选择与生成记录', '系统界面截图'],
      ['yuncai-knowledge.png', '知识库｜文档管理与检索入口', '系统界面截图'],
      ['yuncai-templates.png', '模板库｜报告模板选择', '系统界面截图']
    ]
  },
  {
    target: 'agent', title: '项目界面与验证链路', intro: '',
    items: [
      ['agent-question.png', '01 / 自然语言提问', 'GitHub 仓库截图'],
      ['agent-flow.png', '02 / Router 与 Planner 执行轨迹', 'GitHub 仓库截图'],
      ['agent-sql.png', '03 / 生成 SQL 与校验', 'GitHub 仓库截图'],
      ['agent-chart.png', '04 / 查询结果可视化', 'GitHub 仓库截图'],
      ['agent-conclusion.png', '05 / 经营结论与失败边界', 'GitHub 仓库截图'],
      ['agent-dashboard.png', '06 / 数据概览', 'GitHub 仓库截图']
    ]
  },
  {
    target: 'camel', title: '账号运营数据', intro: '以下为参与运营账号的后台数据，统计周期和指标以各平台后台为准。', collapsed: true, initiallyOpen: true,
    items: [
      ['camel-account-03.png', '小红书｜近 30 天账号数据', '统计周期：2026.11.11—12.10'],
      ['camel-account-02.png', '小红书｜近 7 天账号数据', '统计周期：2026.12.04—12.10'],
      ['camel-account-01.png', '小红书｜单篇笔记数据', '发布于 2026.12.09，数据更新至 12.11'],
      ['camel-account-05.png', '抖音｜近 30 天账号数据', '统计周期：2026.11.11—12.10'],
      ['camel-account-04.png', '抖音｜近 7 天账号数据', '统计周期：2026.12.04—12.10'],
      ['camel-account-06.png', '抖音｜关注增长情况', '统计周期：2026.11.11—12.10'],
      ['camel-account-07.png', '抖音｜单篇作品数据', '发布于 2026.12.09，数据更新至 12.11'],
      ['camel-account-19.png', '抖音｜近期作品发布记录', '后台截图，更新至 12 月 11 日'],
      ['camel-account-09.png', '视频号｜播放来源分布', '统计周期：2026.11.11—12.10'],
      ['camel-account-08.png', '视频号｜近 30 天播放数据', '统计周期：2026.11.11—12.10'],
      ['camel-account-10.png', '视频号｜每日播放记录', '统计周期：2026.11.11—12.10'],
      ['camel-account-11.png', '视频号｜图文数据', '统计周期：2026.11.11—12.10'],
      ['camel-account-12.png', '视频号｜累计播放通知', '2026.11.25'],
      ['camel-account-13.png', '视频号｜关注增长情况', '统计周期：2026.11.11—12.10']
    ]
  },
  {
    target: 'camel', title: '小红书作品管理记录', intro: '账号围绕企业 AI、行业场景和 Agent 等主题持续更新。', collapsed: true, initiallyOpen: true,
    items: [
      ['camel-account-14.png', '小红书｜作品管理页 01', '小红书账号作品记录'],
      ['camel-account-15.png', '小红书｜作品管理页 02', '小红书账号作品记录'],
      ['camel-account-16.png', '小红书｜作品管理页 03', '小红书账号作品记录']
    ]
  },
  {
    target: 'camel', title: '咨询沟通记录', intro: '',
    items: [
      ['camel-09-redacted.png', '小红书｜业务咨询与联系方式承接', '咨询沟通截图（隐去个人信息）'],
      ['camel-10-redacted.png', '视频号｜私信需求沟通', '咨询沟通截图（隐去个人信息）']
    ]
  },
  {
    target: 'about', title: '目标岗位 JD', intro: '这 5 个是我正在对照准备的用户运营、产品运营与平台内容运营岗位。每张下方列出核心要求，以及我已有的对应经历。', roleGroup: true,
    items: [
      ['camel-11.png', 'AI 校招产品｜用户运营实习生', '目标岗位 01', '核心要求：C 端用户增长、活动执行、用户需求调研与反馈整理。', '对应经历：个人账号投票与社群沟通；星驼内容发布和咨询需求整理。'],
      ['camel-12.png', '影石 Insta360｜产品运营实习生', '目标岗位 02', '核心要求：版本宣发、卖点与内容策划、上线执行、数据跟踪及用户反馈。', '对应经历：星驼企业 AI 内容脚本与数据复盘；云璨 AI 应用功能验收。'],
      ['camel-13.png', '创作者方向｜用户运营实习生', '目标岗位 03', '核心要求：创作者内容支持、运营协作、日常数据复盘与策略优化。', '对应经历：个人小红书持续创作、225 人投票和 3 次拼团沟通。'],
      ['camel-14.png', '平台内容与用户运营实习生', '目标岗位 04', '核心要求：AI 角色体验维护、内容策划发布、社区活动与 UGC 共创。', '对应经历：星驼 AI 场景内容制作；个人账号内容互动与活动执行。'],
      ['camel-15.png', '社区与活动｜用户运营实习生', '目标岗位 05', '核心要求：活动发布、社群互动、微信及平台内容维护。', '对应经历：个人社群及拼团活动；星驼多平台发布与私信回复。']
    ]
  },
  {
    target: 'xhs', title: '个人账号内容与互动', intro: '手撕寿司账号的内容展示、社群和用户投票记录，与企业账号数据分开呈现。',
    items: [
      ['personal-account-home.png', '手撕寿司｜小红书账号主页', '截图时显示 974 名粉丝'],
      ['personal-829.jpg', '手账与拼贴内容展示', '个人账号'],
      ['personal-830.jpg', '贴纸书及内容展示', '个人账号'],
      ['personal-826.jpg', '近 30 日内容数据', '2026.11.09—12.08'],
      ['personal-827.jpg', '观看时段与表现较好的内容', '2026.11.09—12.08'],
      ['personal-831.jpg', '贴纸书版本投票｜225 人参与', '用户偏好收集']
    ]
  },
  {
    target: 'xhs', title: '拼团与社群记录', intro: '拼团后台和社群截图用于呈现订单整理、用户沟通与履约实践；后台累计口径不等同于单次活动成果。',
    items: [
      ['personal-822.jpg', '拼团后台｜订单管理入口', '个人项目'],
      ['personal-823.png', '拼团后台｜交易数据', '2026.12.09'],
      ['personal-828.jpg', '拼团身份与开团记录', '个人项目'],
      ['personal-824.jpg', '贴纸交流社群｜486 人', '截图时点'],
      ['personal-825.jpg', '贴纸交流社群｜499 人、58 人', '截图时点']
    ]
  }
];

const yuncaiOutputs = document.createElement('section');
yuncaiOutputs.className = 'project-output-notes';
yuncaiOutputs.innerHTML = `
  <div class="project-output-head"><span>PROJECT MATERIALS</span><h3>参与项目与交付材料</h3></div>
  <div class="project-output-grid">
    <article><b>01 / 智能报告生成系统</b><p>参与系统核心功能验收，接触报告类型选择、知识库管理、模板库等功能模块，并根据测试过程整理操作说明和相关问题记录。</p></article>
    <article><b>02 / 五类 AI 应用系统</b><p>参与合同审查、智能报告、简历筛选、知识库问答、智能工单等系统的操作手册与功能说明整理，了解不同 AI 应用的使用流程和功能边界。</p></article>
    <article><b>03 / 官网内容与数据支持</b><p>参与英文产品内容本地化、SEO 标题与摘要调整及官网发布；跟进 MDaemon、SecurityGateway、MailStore 等产品版本和博客更新，使用监测与邮件提醒工具辅助信息跟进。</p></article>
    <article><b>04 / 多站点 SEO 数据</b><p>参与百度统计、Google Search Console 和 Bing Webmaster Tools 的数据接入与异常排查。</p></article>
  </div>
  <p class="project-output-source">另有个人延展项目 <a href="https://github.com/Kitty-0512/seo-analytics" target="_blank" rel="noopener noreferrer">SEO Analytics ↗</a>，用于展示 SEO 数据分析与技术实践，与云璨内部项目分开呈现。</p>
`;
document.querySelector('#yuncai .yuncai-work-grid')?.after(yuncaiOutputs);

const agentOutputs = document.createElement('section');
agentOutputs.className = 'project-output-notes';
agentOutputs.innerHTML = `
  <div class="project-output-head"><span>FROM QUESTION TO EVIDENCE</span><h3>从问题到结论的实际界面</h3><p>公开仓库保留了问数、执行轨迹、SQL、图表和结论截图，可按下面的顺序核对项目链路。</p></div>
  <div class="project-output-grid">
    <article><b>01 / 提问与规划</b><p>用户输入“最近 30 天 SEO 流量为什么下降？”，系统经意图路由和一次性规划，展示步骤与耗时。</p></article>
    <article><b>02 / 查询与解释</b><p>生成 SQL 后呈现数据表、图表与核心结论；部分步骤失败时保留边界说明，避免把不完整结果写成确定判断。</p></article>
    <article><b>03 / 异常与回归</b><p>围绕常规、边界和异常场景建立 18 条测试用例。相对日期测试曾因固定演示数据与动态查询范围不匹配而返回空结果；调整滚动数据后复测核心查询通过。</p></article>
    <article><b>04 / 功能范围</b><p>仓库同时包含数据概览、分析中心、SQL 工作台与日志诊断界面；前后端实现和截图索引可在 GitHub 查看。</p></article>
  </div>
  <p class="project-output-source"><a href="https://github.com/Kitty-0512/ai-gateway/blob/main/docs/screenshots/README.md" target="_blank" rel="noopener noreferrer">查看 GitHub 截图索引 ↗</a> · <a href="https://github.com/Kitty-0512/ai-gateway" target="_blank" rel="noopener noreferrer">查看项目源码 ↗</a></p>
`;
document.querySelector('#agent .agent-stats')?.after(agentOutputs);

const camelPractice = document.createElement('section');
camelPractice.className = 'camel-practice-notes';
camelPractice.innerHTML = `
  <div class="camel-practice-heading"><span>CONTENT PROCESS</span><h3>内容策划与制作流程</h3><p>根据实习期间的工作记录整理。</p></div>
  <ol class="camel-practice-steps">
    <li><b>01 / 找准问题</b><p>核对负责账号的 SEO 关键词，检索小红书、抖音和视频号的同类内容，筛选与企业 AI 场景匹配的选题。</p></li>
    <li><b>02 / 对标分析</b><p>记录同类内容的画面、脚本、标题和封面结构，整理成不同的内容模板，用于后续制作。</p></li>
    <li><b>03 / 制作发布</b><p>把业务问题转成脚本与素材，结合 AI 工具制作图文或视频，核对标题、正文和标签中的关键词后参与多平台发布。</p></li>
    <li><b>04 / 看数据与反馈</b><p>记录曝光、互动和私信反馈，补充待优化项，再调整画面、开头与利益点表达。</p></li>
  </ol>
  <div class="camel-practice-examples">
    <article><span>模板测试 01</span><h4>手绘骆驼问答</h4><p>尝试用角色对话解释企业 AI 化问题；在测试记录中提出缩小插画、强化标题和关键信息的改进方向。</p></article>
    <article><span>模板测试 02</span><h4>ERP / MES × AI Agent</h4><p>用系统界面与流程图解释“已有 ERP、MES 为什么还需要 AI”；复盘时提出增加具体业务结果画面，减少抽象界面堆叠。</p></article>
  </div>
`;
document.querySelector('#camel .camel-account-data')?.before(camelPractice);

const camelResearch = document.createElement('details');
camelResearch.className = 'camel-research-notes';
camelResearch.innerHTML = `
  <summary>企业 AI 主题研究与内容策划</summary>
  <p class="camel-research-intro">整理 SEO、GTM 和 B 端销售相关资料，为企业 AI 内容选题找角度。</p>
  <div class="camel-research-grid">
    <article><b>01 / 小红书 SEO 与 GEO</b><small>《aria小红书 SEO与GEO实战解析》摘要</small><p>从用户搜索的问题出发找选题，查看三平台同类内容的受众与形式，并把核心词放进标题、正文和标签。</p></article>
    <article><b>02 / GTM 视角</b><small>《菠萝蜜GTM实践访谈》文本</small><p>梳理客户问题、产品能力和具体场景之间的关系，帮助自己写出更贴近业务的内容。</p></article>
    <article><b>03 / B 端客户旅程</b><small>《硫酸纸海外销售工程师工作分享》摘要</small><p>梳理从内容触达到咨询、需求确认和方案沟通的过程，用来观察私信里出现的真实问题。</p></article>
    <article><b>04 / 效果指标</b><small>《小福老师海外营销岗位职业发展访谈》摘要</small><p>看内容表现时，分别记录播放、互动和咨询，关注用户是否进一步提出需求。</p></article>
  </div>
  <div class="camel-research-next"><b>下一步想验证</b><ol><li>同一关键词下，不同内容形式在搜索结果中的稳定性。</li><li>哪类企业 AI 用户问题更容易带来可交接咨询。</li><li>标题、封面和脚本分别调整后，观看与咨询数据如何变化。</li><li>固定问题清单后，GEO 回答能否正确提及企业能力及来源。</li></ol></div>
`;
document.querySelector('#camel .insight')?.before(camelResearch);

const allEvidence = [];
const sourcePrefix = './assets/evidence/';
const viewer = document.createElement('dialog');
viewer.className = 'evidence-viewer';
viewer.setAttribute('aria-label', '查看原始截图');
viewer.innerHTML = '<div class="evidence-viewer-bar"><span id="evidence-viewer-count"></span><button type="button" id="evidence-viewer-close" aria-label="关闭截图">×</button></div><img id="evidence-viewer-image" alt=""><p id="evidence-viewer-caption"></p><div class="evidence-viewer-nav"><button type="button" id="evidence-prev">← 上一张</button><button type="button" id="evidence-next">下一张 →</button></div>';
document.body.append(viewer);
const viewerImage = viewer.querySelector('#evidence-viewer-image');
const viewerCaption = viewer.querySelector('#evidence-viewer-caption');
const viewerCount = viewer.querySelector('#evidence-viewer-count');
let activeEvidence = 0;
let activeEvidenceGroup = [];
let lastEvidenceButton = null;

function showEvidence(index) {
  activeEvidence = index;
  const item = allEvidence[activeEvidence];
  viewerImage.src = sourcePrefix + item.file;
  viewerImage.alt = item.title;
  viewerCaption.textContent = `${item.title} · ${item.period}`;
  viewerCount.textContent = `${activeEvidenceGroup.indexOf(activeEvidence) + 1} / ${activeEvidenceGroup.length}`;
  if (!viewer.open) {
    if (lastEvidenceButton) {
      const rect = lastEvidenceButton.getBoundingClientRect();
      viewer.style.setProperty('--focus-dx', `${rect.left + rect.width / 2 - innerWidth / 2}px`);
      viewer.style.setProperty('--focus-dy', `${rect.top + rect.height / 2 - innerHeight / 2}px`);
    }
    viewer.showModal();
  }
}

function stepEvidence(delta) {
  const position = activeEvidenceGroup.indexOf(activeEvidence);
  showEvidence(activeEvidenceGroup[(position + delta + activeEvidenceGroup.length) % activeEvidenceGroup.length]);
}

for (const group of evidenceGroups) {
  const caseBody = document.querySelector(`#${group.target} .wrap`) || document.getElementById(group.target);
  if (!caseBody) continue;
  const section = document.createElement(group.collapsed ? 'details' : 'section');
  section.className = `evidence-section${group.collapsed ? ' evidence-collapsed' : ''}`;
  if (group.collapsed) {
    section.open = Boolean(group.initiallyOpen);
    const summary = document.createElement('summary');
    summary.textContent = `${group.title} · ${group.items.length} 张`;
    section.append(summary);
  } else {
    const heading = document.createElement('h3');
    heading.textContent = group.title;
    section.append(heading);
  }
  if (group.intro) {
    const intro = document.createElement('p');
    intro.className = 'evidence-intro';
    intro.textContent = group.intro;
    section.append(intro);
  }
  const grid = document.createElement('div');
  grid.className = 'evidence-grid';
  const groupIndexes = [];
  for (const [file, title, period, requirement, match] of group.items) {
    const index = allEvidence.push({ file, title, period }) - 1;
    groupIndexes.push(index);
    const figure = document.createElement('figure');
    figure.className = 'evidence-card';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'evidence-image-button';
    button.setAttribute('aria-label', `放大查看：${title}`);
    const img = document.createElement('img');
    img.src = sourcePrefix + file;
    img.alt = title;
    img.loading = 'lazy';
    img.decoding = 'async';
    button.append(img);
    button.addEventListener('click', () => { lastEvidenceButton = button; activeEvidenceGroup = groupIndexes; showEvidence(index); });
    const caption = document.createElement('figcaption');
    caption.innerHTML = `<strong></strong><small></small>`;
    caption.querySelector('strong').textContent = title;
    caption.querySelector('small').textContent = period;
    if (group.roleGroup) {
      const requirementLine = document.createElement('p');
      requirementLine.className = 'evidence-role-detail';
      requirementLine.textContent = requirement;
      const matchLine = document.createElement('p');
      matchLine.className = 'evidence-role-match';
      matchLine.textContent = match;
      caption.append(requirementLine, matchLine);
    }
    figure.append(button, caption);
    grid.append(figure);
  }
  section.append(grid);
  caseBody.append(section);
  if (group.roleGroup) {
    section.id = 'target-roles';
    const jump = document.createElement('button');
    jump.type = 'button';
    jump.className = 'target-roles-jump';
    jump.textContent = '查看目标岗位 JD ↓';
    jump.addEventListener('click', () => section.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    document.querySelector('#about .about-profile > div')?.append(jump);
  }
}

viewer.querySelector('#evidence-viewer-close').addEventListener('click', () => viewer.close());
viewer.querySelector('#evidence-prev').addEventListener('click', () => stepEvidence(-1));
viewer.querySelector('#evidence-next').addEventListener('click', () => stepEvidence(1));
viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
viewer.addEventListener('close', () => lastEvidenceButton?.focus());
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') stepEvidence(-1);
  if (event.key === 'ArrowRight') stepEvidence(1);
});
