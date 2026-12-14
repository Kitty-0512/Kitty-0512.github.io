(() => {
  // The Sites CDN occasionally rejects individual image requests on mobile.
  // The GitHub Pages deployment serves the same public assets as a fallback.
  const fallback = img => {
    if (!img.getAttribute('src')?.startsWith('./assets/') || img.dataset.assetFallback) return;
    img.dataset.assetFallback = 'true';
    img.src = new URL(img.getAttribute('src'), 'https://kitty-0512.github.io/portfolio/').href;
  };
  document.addEventListener('error', event => {
    if (event.target instanceof HTMLImageElement) fallback(event.target);
  }, true);
  document.querySelectorAll('img[src^="./assets/"]').forEach(img => {
    if (img.complete && img.naturalWidth === 0) fallback(img);
  });
  const caseEl = document.querySelector('#camel .wrap');
  if (!caseEl) return;
  const story = document.createElement('div');
  story.className = 'camel-story';
  story.innerHTML = `
    <section class="camel-explore" aria-label="双账号案例入口">
      <button class="camel-computer" type="button" aria-expanded="false" aria-controls="camel-unfold">
        <span class="camel-monitor"><span class="camel-screen"><span class="camel-mini camel-mini-a">A<br><small>实操型 IP</small></span><span class="camel-mini camel-mini-b">B<br><small>顾问型</small></span></span></span>
        <span class="camel-stand"></span><span class="camel-base"></span>
        <span class="camel-explore-label">CLICK TO EXPLORE</span>
      </button>
      <p class="camel-kicker">CASE 01 / XCAMEL</p>
      <h2>星驼企业 AI 内容矩阵运营</h2>
      <p>从双账号运营测试到内容表现分析</p>
    </section>
    <div class="camel-unfold" id="camel-unfold" hidden>
      <div class="camel-pages">
        <article class="camel-page camel-page-a"><span class="camel-page-label">ACCOUNT A / 薄荷绿</span><h3>一只懂AI的驼</h3><p>AI 实操与知识分享型账号 · 卡通骆驼 IP</p><div class="camel-tags"><span>技术热点</span><span>AI 工具</span><span>行业案例</span><span>企业 AI 落地</span></div><button class="camel-proof" type="button" data-camel-image="./assets/evidence/account-a-home.png" aria-label="放大一只懂AI的驼主页截图"><img src="./assets/evidence/account-a-home.png" alt="一只懂AI的驼的小红书主页"></button><small>真实账号主页，点击放大</small></article>
        <article class="camel-page camel-page-b"><span class="camel-page-label">ACCOUNT B / 淡紫色</span><h3>tuo驼顾问</h3><p>企业 AI 顾问与方法论型账号 · 专业顾问形象</p><div class="camel-tags"><span>CRM / ERP</span><span>Agent 应用</span><span>落地误区</span><span>业务方法</span></div><button class="camel-proof" type="button" data-camel-image="./assets/evidence/account-b-home.png" aria-label="放大tuo驼顾问主页截图"><img src="./assets/evidence/account-b-home.png" alt="tuo驼顾问的小红书主页"></button><small>真实账号主页，点击放大</small></article>
      </div>
      <div class="camel-analysis">
        <section><span>01 / PROJECT BACKGROUND</span><h3>项目背景</h3><p>参与两个企业 AI 内容账号在小红书、抖音、视频号的运营测试，围绕企业 AI 化、智能体应用和行业案例制作内容。目标用户包括企业老板、业务负责人和 IT 数字化负责人；内容也承接企业 AI 咨询需求。</p><div class="camel-facts"><b>2 个账号</b><b>3 个平台</b><b>企业 AI 主题</b><b>商业线索承接</b></div></section>
        <section><span>02 / ACCOUNT POSITIONING</span><h3>双账号定位</h3><div class="camel-compare"><p><b>A｜实操型 IP</b>统一卡通形象，以技术热点、AI 工具和行业案例为入口，表达相对轻松。</p><p><b>B｜专业顾问型</b>结合真人、插画与产品界面，讨论企业管理系统、Agent 与落地方法，表达相对正式。</p></div></section>
        <section><span>03 / CONTENT STRATEGY</span><h3>内容策略与用户需求</h3><div class="camel-compare"><p><b>技术认知</b>Harness、API、Codex：帮助用户了解工具能力与使用方式。</p><p><b>行业场景</b>物业、酒店、制造业 AI 化：用业务问题解释应用方式。</p><p><b>企业落地</b>Agent 定制与落地误区：回应实施难度和业务适配问题。</p></div><small>技术热点有助于扩大内容入口，观看者不一定都是潜在企业客户。</small></section>
        <section><span>04 / DATA PERFORMANCE</span><h3>双账号数据表现</h3><div class="camel-time"><div><small>账号 A 平均观看时长</small><strong>25 秒</strong></div><div><small>账号 B 本次对比平均观看时长</small><strong>13 秒</strong></div></div><p>A 约为 B 的 1.92 倍。账号 A 的后台记录还显示整体封面点击率 7.2%、一篇笔记点击率 8.2%、首页推荐占比 69%、视频完播率 3.6%。这些指标不与其他平台数据合并。</p></section>
        <section><span>05 / CONTENT REVIEW</span><h3>内容表现差异</h3><div class="camel-compare"><p><b>人设与视觉</b>A 的 IP 和封面较统一；B 混合真人、插画和界面，值得进一步统一视觉规范。</p><p><b>选题与节奏</b>A 的入口较丰富；B 的专业信息较集中。13 秒观看时长提示需要继续检查开头与术语密度，尚不能单独证明原因。</p></div></section>
        <section><span>06 / OPTIMIZATION</span><h3>后续优化建议</h3><div class="camel-compare"><p><b>账号 A</b>保留卡通 IP，优化视频开头，让技术热点连接具体业务场景；分别观察留存和有效咨询。</p><p><b>账号 B</b>统一封面，用业务问题切入，减少开头术语堆叠，借行业案例解释方法论。</p></div><small>以上是待测试建议，不作为已验证的增长成果。</small></section>
        <section><span>07 / MY CONTRIBUTION</span><h3>我的工作与个人贡献</h3><p>参与选题、竞品分析、脚本和图文视频制作；用 Excel 整理两个账号的曝光、观看及互动数据，跟进评论和私信。两个月累计承接 4 位有效商业客户线索，并协助后续对接。账号数据是团队整体表现。</p></section>
        <section class="camel-takeaway"><span>08 / KEY TAKEAWAY</span><h3>流量表现不等于商业价值</h3><p>播放和互动只是内容表现的一部分。我更关注内容吸引了谁、是否帮助潜在客户理解企业 AI 的实际用途，以及有没有产生具体咨询。</p></section>
      </div>
    </div>`;
  caseEl.insertBefore(story, caseEl.querySelector('.title-row'));
  const trigger = story.querySelector('.camel-computer');
  trigger.addEventListener('click', () => {
    const opened = trigger.getAttribute('aria-expanded') === 'true';
    trigger.setAttribute('aria-expanded', String(!opened));
    story.querySelector('#camel-unfold').hidden = opened;
    story.classList.toggle('is-expanded', !opened);
    if (!opened) story.querySelector('#camel-unfold').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  });
  story.querySelectorAll('[data-camel-image]').forEach(button => button.addEventListener('click', () => {
    const viewer = document.createElement('dialog');
    viewer.className = 'camel-image-viewer';
    viewer.innerHTML = `<button type="button" aria-label="关闭图片">×</button><img alt="账号作品记录放大图">`;
    viewer.querySelector('img').src = button.dataset.camelImage;
    viewer.querySelector('button').addEventListener('click', () => viewer.close());
    viewer.addEventListener('close', () => viewer.remove());
    document.body.appendChild(viewer); viewer.showModal();
  }));
})();
