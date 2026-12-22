/* 两版共用的视图。只接收可公开的展示字段，不读取会话或服务配置。 */
const UI = (() => {
  'use strict';
  const shapes = {
    chat:'M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v9a2.5 2.5 0 0 1-2.5 2.5H10l-6 4z M8 8h8M8 12h5',
    flow:'M10 3h5v5h-5z M3 16h6v5H3z M15 16h6v5h-6z M12.5 8v4H6v4M12.5 12H18v4',
    book:'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4Q16 3 12 6v15',
    notes:'M5 3h14v18H5z M9 3v18m3-13h4m-4 4h3M3 7h3m-3 5h3m-3 5h3',
    check:'m5 12 4 4 10-10',
    x:'m6 6 12 12M6 18 18 6',
    right:'m9 6 6 6-6 6',
    down:'m6 9 6 6 6-6',
    back:'M20 12H4l6-6m-6 6 6 6',
    info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 11v5m0-9v.4',
    code:'m7 7-5 5 5 5m10-10 5 5-5 5m-3-14-4 18',
    play:'M7 4.7a1 1 0 0 1 1.49-.87l12 7.3a1 1 0 0 1 0 1.74l-12 7.3A1 1 0 0 1 7 19.3Z',
    pause:'M6 5h3v14H6zm9 0h3v14h-3z',
    prev:'M5 5h1v14H5zM19 5v14L9 12z',
    next:'M18 5h1v14h-1zM5 5v14l10-7z',
    watch:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M10 8.5v7l6-3.5z',
    cursor:'m8 8 5.3 13.6 2-5.7 5.8-2.1L8 8Zm-3 0H2m6-3V2m-3.7 2.3L2.5 2.5m10.3 2.8 2.3-2.2M5 13l-2.2 2.2',
    replay:'M3 11a9 9 0 1 1 2 7M3 4v7h7',
    history:'M3 11a9 9 0 1 1 2 7M3 4v7h6m3-4v6l3 2',
    clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
    calc:'M5 3h14v18H5zM9 7h6m-6 4h.2m2.8 0h.2m2.8 0h.2M9 14h.2m2.8 0h.2m2.8 0v3M9 17h.2m2.8 0h.2',
    gift:'M3 9h18v4H3z M5 13v8h14v-8M12 9v12m0-12C.5 10 6-4 12 9c6-13 11.5 1 0 0',
    refund:'M3 10a9 9 0 1 1 1.8 7M3 4v6h6m1-2 3 4 3-4m-6 5h6m-6 3h6m-3-4v6',
    calendar:'M4 5h16v16H4z M8 3v4m8-4v4M4 10h16M9 15l2 2 4-4',
    user:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M4 21a8 7 0 0 1 16 0',
    headset:'M3 15v-4a9 9 0 0 1 18 0v5m-18-5h4v7H5a2 2 0 0 1-2-2zm18 0h-4v7h4z M21 17a5 4 0 0 1-5 4h-4',
    shield:'M12 2 4 5v6q0 7 8 11 8-4 8-11V5z M8 12l3 3 5-6',
    search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
    focus:'M3 8V4h5m8 0h5v4m0 8v4h-5m-8 0H3v-4m13-4a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
    send:'m3 3 18 9-18 9 3-9zm3 9h15',
    box:'m12 2 9 5v10l-9 5-9-5V7zm0 20V12l9-5M3 7l9 5m-4-7 9 5',
    layers:'m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
    receipt:'M5 3l3 2 4-2 4 2 3-2v18l-3-2-4 2-4-2-3 2zM9 9h6m-6 5h6',
    plus:'M5 12h14m-7-7v14',
    local:'M2 4h20v13H2z M12 17v4m-5 0h10'
  };
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const all = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));
  const esc = text => String(text ?? '').replace(/[&<>"']/g, c =>
    ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
  const icon = (name, size = 18) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${['play','pause','prev','next'].includes(name) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${shapes[name] || shapes.info}"/></svg>`;
  const money = n => '¥' + (n / 100).toFixed(2);
  const details = rows => `<dl>${rows.map(([key, value]) => `<div><dt>${esc(key)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>`;
  const title = (name, text) => `<h2>${icon(name, 20)}${esc(text)}</h2>`;

  function shell({rail = '', controls = '', aside = '', composer = '', privateMode = false} = {}) {
    const mode = document.body.dataset.mode;
    $('#app').innerHTML = `
      <header class="bar"><div class="wrap">
        <h1><img src="assets/mark.svg" width="36" height="36" alt="">电商客服 Agent</h1>
        ${privateMode ? '<span class="private-label">个人版</span>' : `
        <nav aria-label="展示方式">
          <a href="./index.html" ${mode === 'watch' ? 'aria-current="page"' : ''}>${icon('watch')}观看演示</a>
          <a href="./experience.html" ${mode === 'try' ? 'aria-current="page"' : ''}>${icon('cursor')}交互体验</a>
        </nav>`}
        <button class="plain about" id="about">${icon('book')}项目说明</button>
      </div></header>
      <main class="wrap">
        ${rail}
        <div class="tabs" role="group" aria-label="查看内容">
          <button data-tab="chat" aria-pressed="true">对话</button>
          <button data-tab="flow" aria-pressed="false">处理过程 <span id="tabCount"></span></button>
        </div>
        <div class="board" data-tab="chat">
          <section class="panel chat" aria-label="客服对话">
            <header>${title('chat','客服对话')}<span class="status" id="reception">AI 接待中</span></header>
            <div class="messages" id="messages" role="log" aria-live="polite" aria-label="消息记录"></div>
            <div id="attention" aria-live="polite"></div>
            ${composer}
          </section>
          <section class="panel flow" aria-label="处理过程">
            <header>${title('flow','处理过程')}<span id="source"></span></header>
            <div class="process" id="process"></div>
            <footer><button id="tech">${icon('code')}技术详情<span>模型、工作流与评估</span>${icon('right',16)}</button></footer>
          </section>
        </div>
        ${controls}
        <footer class="byline"><span>${icon('shield',15)}真实业务流程 <i></i> 模拟订单数据 <i></i> ${privateMode ? '本机演练' : '公开演示环境'}</span>${aside}</footer>
      </main>
      <dialog id="dialog" aria-labelledby="dialogTitle"><header><h2 id="dialogTitle"></h2><button class="square" aria-label="关闭" id="close">${icon('x',20)}</button></header><article></article></dialog>`;
    all('.tabs button').forEach(b => b.onclick = () => selectTab(b.dataset.tab));
    $('#close').onclick = () => $('#dialog').close();
    $('#dialog').addEventListener('click', e => {
      const rect = e.currentTarget.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom)
        e.currentTarget.close();
    });
    $('#about').onclick = () => modal('项目说明', about(privateMode));
    $('#messages').addEventListener('click', e => {
      const button = e.target.closest('[data-turn]');
      if (button) document.dispatchEvent(new CustomEvent('show-turn',{detail:Number(button.dataset.turn)}));
    });
  }
  function selectTab(tab) {
    $('.board').dataset.tab = tab;
    all('.tabs button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tab === tab)));
    if (tab === 'chat') bottom();
    else {
      const list = $('#process');
      const target = $('.active, .review, .human, .silent',list);
      if (target && target.getBoundingClientRect().bottom > list.getBoundingClientRect().bottom)
        list.scrollTop = Math.max(0, target.offsetTop - 14);
    }
  }
  function bottom() {
    const box = $('#messages');
    box.scrollTop = box.scrollHeight;
  }
  function modal(name, html) {
    const dialog = $('#dialog');
    $('#dialogTitle').textContent = name;
    $('article', dialog).innerHTML = html;
    if (!dialog.open) dialog.showModal();
    $('article', dialog).scrollTop = 0;
  }
  function about(local) {
    return `<h3>为什么做这件事</h3>
      <p>做电商运营时，我在上新高峰经常碰到同一位顾客分几次下单，又退款、兑打卡奖。客服要来回查订单和记录，少看一笔就可能漏送或多送。</p>
      <h3>我把判断分给三个角色</h3>
      ${details([['AI 客服','理解咨询，找出适用的商品资料并组织回复。'],['业务程序','逐单判断包邮，跨单算满赠，扣掉退款和已送份数。'],['人工客服','核对选款和异常。漏发或顾客明确要求人工时，暂停整段自动回复。']])}
      <h3>一笔退款会改变什么</h3>
      <p>昨天买 50 元，今天补 20 元。满赠按 70 元算，今天这单却不包邮。再退 6.80 元后，累计只剩 63.20 元，本次少送一份 25P。客服能看到计算依据，不用凭记忆判断。</p>
      <h3>怎样体验</h3>
      <p>${local ? '输入顾客的问题，右侧按实际执行过程更新。点击历史答复下方的入口可回看当轮依据。仅使用模拟资料，请勿填写真实客户信息。' :
        '点播放看完五段咨询，或去「交互体验」把退款从 2 元改成 2.01 元。点击节点看依据，手机上切换到「处理过程」。公开页回放本地实测记录，个人版支持自由对话。'}</p>
      <p>打卡演示选用需要人工确认款式的案例。个人版还可查模拟成绩表，经顾客确认后登记，绑定冲突交人工。</p>
      <h3>验证到哪一步</h3>
      <p>早期原型首次独立合成测试通过 35 / 40 个场景，有 1 次漏提醒。技术详情可查看评估口径。已完成 24 题单人模拟对照。独立与辅助判断各通过 8 / 12 题，尚未证实提效。</p>
      <p class="subtle">这是我离职后根据工作经历制作的个人项目。我梳理规则和验收场景，借助 Codex 开发。订单、顾客和打卡记录均为合成数据，未接入真实店铺，未产生退款、核销或对外通知。${local ? '' : '此页只在浏览器运行，不调用模型。'}</p>`;
  }

  function tech(record, local = false) {
    const {nodes = [], calls = [], intent, proposed, retrieval, elapsed} = record || {};
    const technical = nodes.map(n => n.key).join(' → ');
    const sources = nodes.filter(n => n.key === 'retrieve').flatMap(n => n.rows || []);
    const times = nodes.filter(n => n.ms != null).map(n => [n.title,n.ms + ' ms']);
    const logs = calls.map(c => `<div class="call"><strong>${esc(c.label)}</strong><small>${esc(c.model)}</small>
      <span>${c.ms == null ? '未计时' : esc(c.ms) + ' ms'} · ${c.estimated ? '估算 ' : ''}输入 ${esc(c.input)}${c.output != null ? ' / 输出 ' + esc(c.output) : ''} Token</span></div>`).join('');
    modal('技术详情', `
      <h3>${!record ? '尚未选择处理记录' : local ? '所选消息的执行记录' : record.verified ? '本地运行记录回放' : '预设流程示意'}</h3>
      <p class="subtle">${!record ? (local ? '发送消息并完成处理后，可查看实际节点和模型用量。' : '点击任意场景，即可查看对应的本地运行记录。') :
        local ? '下列信息来自所选消息。没有运行的节点和调用不会列出。' :
        '公开页面不进行推理。动画时长与原始运行耗时相互独立，浏览器试算不修改运行记录。'}</p>
      ${technical ? `<div class="path">${esc(technical)}</div>` : ''}
      ${record ? details([['意图初判',proposed],['最终分类',intent],['检索方式',retrieval],['整轮耗时',elapsed != null ? elapsed + ' ms' : null]].filter(([,v])=>v)) : ''}
      ${sources.length ? '<h3>检索证据</h3>'+details(sources) : ''}
      ${logs ? '<h3>模型调用</h3>'+logs : ''}
      ${times.length ? '<h3>节点耗时</h3>'+details(times)+'<p class="subtle">按毫秒取整，0 ms 表示耗时不足半毫秒。整轮耗时另含调度等开销。</p>' : ''}
      ${local && technical && !logs ? '<p>本轮没有模型调用记录。</p>' : ''}
      <h3>个人版运行架构</h3>
      <p>网页 → Python 会话收件箱 → LangGraph。Qwen3.5 9B 识别意图、核对证据并组织商品回复。程序校验订单、计算金额、控制登记和接管。明确要求人工时可跳过模型。</p>
      <p>商品问题可拆成多问。Qwen3 Embedding 0.6B 做向量检索，结合关键词和规格筛选，每问最多取 4 条候选。模型选证据，程序检查关键数值和措辞。缺少依据时请人工核实，不用相似度代替正确率。</p>
      <h3>历史评估 · 本地 Qwen 双模型</h3>
      ${details([['客服开发回归','200 / 200'],['易误判专项','24 / 24'],['首次独立合成留出集','35 / 40 个场景 · 87.5%'],['人工提醒召回','17 / 18 · 94.44%'],['额外提醒','0 次']])}
      <p>留出集共 45 条消息。原型遇到「人工客福」曾漏掉转接。个人版已针对这个错字复测，历史分数保持不变。</p>
      <p class="subtle">以上是原客服原型在合成样本上的历史成绩，不能用于推断新版网页表现、真实店铺准确率或节省的工时。</p>`);
  }

  function reception(human, review = false) {
    const badge = $('#reception');
    badge.className = 'status' + (human ? ' hold' : '');
    badge.textContent = human ? '人工接管 · AI 暂停' : review ? 'AI 接待中 · 有待确认事项' : 'AI 接待中';
  }
  const product = () => `<div class="product">
    <img src="assets/paper.svg" width="98" height="82" alt="B5 拍纸本示意图">
    <div><small>咨询商品</small><strong>B5 拍纸本</strong><span>双面印刷 · 100P</span></div>
  </div>`;
  function ask(text, attachment = '') {
    return `<div class="message buyer"><img class="avatar" src="assets/customer.svg" alt="">
      <div class="message-content"><div class="sender">顾客 <b>A001</b></div>${attachment}
      <div class="bubble">${esc(text)}</div></div></div>`;
  }
  function answer(reply, index, caption = '查看处理过程', glyph = 'flow') {
    const rich = esc(reply).replace(/(1\.25 厘米|\d+\.\d{2} 元|25P 满赠|待人工确认|B5 25P × 1|B7 50P × 2|连续 21 天)/g, '<strong>$1</strong>');
    return `<div class="message agent"><img class="avatar" src="assets/mark.svg" alt="">
      <div class="message-content"><div class="sender">AI 客服</div>
      <div class="bubble">${rich}</div>
      <button class="evidence" data-turn="${index}">${icon(glyph,14)}${esc(caption)}${icon('right',13)}</button></div></div>`;
  }
  const event = (text, tone = '') => `<div class="event ${tone}">${esc(text)}</div>`;
  const divider = text => `<div class="divider"><span>${esc(text)}</span></div>`;
  function add(html) {
    $('#messages').insertAdjacentHTML('beforeend', html);
    bottom();
  }

  function evidenceFor(node) {
    if (node.key === 'retrieve' && node.rows.some(([k]) => k === '原文')) {
      const titles = node.rows.filter(([k]) => k === '资料来源');
      return node.rows.filter(([k]) => k === '原文').map(([,quote],i) => {
        const name = titles[i]?.[1] || '商品资料';
        const subject = name.startsWith('B5 拍纸本 100P') ? 'B5 拍纸本 · 厚度参考' : name;
        return `<div class="quote"><div>${icon('notes',15)}${esc(subject)}</div><p>${esc(quote).replace('1.25 厘米','<b>1.25 厘米</b>')}</p></div>`;
      }).join('');
    }
    return details(node.rows);
  }
  const symbols = {sanitize:'shield', classify:'focus', retrieve:'book', generate:'chat', activity:'gift',
    orders:'receipt', refund:'refund', checkin:'calendar', human:'headset', policy:'shield', lookup_order:'search',
    approve:'clock', handoff:'headset', reply:'chat', receive:'chat', resume:'replay', silent:'pause',
    rules:'book', review:'clock', status:'box'};
  function flow(nodes = [], done = nodes.length, {fresh = false, label = '', paused = false} = {}) {
    const list = $('#process');
    const open = fresh ? new Map() : new Map(all('details:not(.future)',list).map(d => [d.dataset.key,d.open]));
    const focused = !fresh && $('summary:focus',list)?.parentElement.dataset.key;
    if (fresh) list.scrollTop = 0;
    if (label) $('#source').textContent = label;
    $('#tabCount').textContent = nodes.length ? done + '/' + nodes.length : '';
    list.innerHTML = nodes.map((n,i) => {
      const active = i === done;
      const ready = i < done;
      const tone = ready ? (n.status || 'done') : active ? (paused ? 'paused' : 'active') : 'waiting';
      const status = ({review:'待人工确认', human:'已接管', silent:'AI 已暂停', done:'已完成', paused:'已暂停', active:'进行中', waiting:'待处理', error:'未完成'})[tone];
      const check = tone === 'done';
      const expanded = ready && (open.get(n.key) ?? n.pin);
      const expandable = ready && n.rows?.length;
      return `<div class="step ${tone}" data-node="${esc(n.key)}">
        <div class="node-icon">${icon(symbols[n.key] || 'layers',19)}</div>
        <div class="step-content"><details data-key="${esc(n.key)}" class="${expandable ? '' : 'future'}" ${expanded ? 'open' : ''}>
          <summary ${expandable ? '' : 'inert'}><span class="step-name">${esc(n.title)}</span>
          ${expandable ? icon('down',15) : ''}
          <span class="indicator" aria-label="${esc(status)}">${check ? icon('check',13) : tone === 'active' ? '<b></b>' : icon(tone === 'human' ? 'headset' : 'clock',14)}${check ? '' : status}</span>
          ${ready && n.note ? `<span class="step-note">${esc(n.note)}</span>` : ''}</summary>
          ${expandable ? `<div class="evidence-body${open.get(n.key) ? ' retained' : ''}">${evidenceFor(n)}</div>` : ''}
        </details></div></div>`;
    }).join('');
    if (focused) all('details',list).find(d => d.dataset.key === focused)?.querySelector('summary')?.focus({preventScroll:true});
    const marker = list.children[Math.min(done, nodes.length-1)];
    if (!fresh && marker && marker.getBoundingClientRect().bottom > list.getBoundingClientRect().bottom)
      list.scrollTop += marker.getBoundingClientRect().bottom - list.getBoundingClientRect().bottom + 10;
  }
  function idle(title, hint, glyph='flow') {
    $('#process').innerHTML = `<div class="idle">${icon(glyph,28)}<h3>${esc(title)}</h3><p>${esc(hint)}</p></div>`;
    $('#tabCount').textContent = '';
  }
  return { $, all, esc, icon, money, details, shell, about, modal, tech, reception, product,
    ask, answer, event, divider, add, bottom, flow, idle, selectTab };
})();
