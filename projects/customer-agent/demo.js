(() => {
  'use strict';
  const { $, all, icon, money, esc } = UI;
  const watch = document.body.dataset.mode === 'watch';
  const names = ['商品咨询','跨单满赠','退款重算','打卡兑换','漏发接管'];
  const glyphs = ['book','gift','refund','calendar','headset'];
  const captions = ['商品知识库','订单与满赠明细','退款前后对比','打卡核验记录','交接摘要'];
  const durations = [8000, 11000, 11000, 10000, 10000];
  const starts = durations.map((_, i) => durations.slice(0, i).reduce((a,b) => a+b, 0));
  const length = starts.at(-1) + durations.at(-1);
  const scenarios = names.map((name, i) => `<button data-scene="${i}" aria-label="${watch ? '跳转到' : '发送'}${name}">
    <span class="number">${watch ? '0' + (i+1) : icon(glyphs[i],18)}</span><span>${name}</span></button>`).join('<i></i>');
  const rail = `<div class="brief"><strong>跨单满赠，退款后还送吗？</strong><span>AI 读懂咨询，程序核算权益，异常交给人工</span></div>
    <div class="rail" aria-label="五个咨询场景">${scenarios}</div>`;
  const media = `<div class="player">
    <button class="primary" id="play"></button>
    <button id="prev" class="square" title="上一场景" aria-label="上一场景">${icon('prev',16)}</button>
    <button id="next" class="square" title="下一场景" aria-label="下一场景">${icon('next',16)}</button>
    <div class="track"><progress max="${length}" value="0"></progress>
      <input id="seek" type="range" aria-label="播放进度" min="0" max="${length}" value="0" step="50"></div>
    <time id="timer"></time>
    <select aria-label="播放速度" id="speed" title="播放速度">
      <option value="0.75">0.75×</option><option value="1" selected>1.0×</option>
      <option value="1.5">1.5×</option><option value="2">2.0×</option>
    </select>
    <button class="plain" id="replay" title="从头重播" aria-label="重播">${icon('replay',17)}<span>重播</span></button>
  </div>`;
  const actions = `<div class="actions">
    <span id="state"></span>
    <button class="plain" id="trial">${icon('calc',17)}修改金额试算</button>
    <button class="plain" id="reset">${icon('replay',16)}重新开始演示</button>
  </div>`;
  UI.shell({ rail, controls: watch ? media : actions,
    aside: watch ? '<span>播放速度与原始推理耗时无关</span>' : '<span>点击上方场景发送示例消息</span>' });
  const session = {refunded:false, review:false, human:false, notified:false};
  let history = [], selected, running = false, pos = 0, last, rate = 1, raf, busy = false, frame = '';
  let intro = true, current = 0;
  const player = $('#play');
  const source = r => r.verified ? '运行记录回放' : '流程示意';
  const scene = (i, refunded = session.refunded) =>
    (!refunded && RECORDS.before[i]) || RECORDS.scenes[i];
  function mark(i) {
    all('[data-scene]').forEach((b, j) => {
      if (j === i) b.setAttribute('aria-current','step');
      else b.removeAttribute('aria-current');
      b.classList.toggle('passed', watch && j < i);
      b.disabled = !watch && (busy || session.human);
    });
  }
  function receipt(i, refunded) {
    if (i === 0) return UI.product();
    const rows = [
      ['昨日 · A01', '¥50.00', '已发货 · 10P 试吃已送'],
      ['今日 · A02', '¥20.00', '未发货']
    ];
    const card = i === 4 ? rows.slice(0,1) : i === 3 ? rows.slice(1) : rows;
    return `<div class="receipt">
      <strong>${icon('receipt',15)}${i === 3 ? '关联订单' : '订单记录'} <small>第 6 期</small></strong>
      ${card.map(([a,b,c])=>`<div><b>${a}</b><span>${c}</span><b>${b}</b></div>`).join('')}
      ${(i === 2 || (i === 3 && refunded)) ? '<div class="refund-row"><b>模拟退款成功</b><span>今日订单</span><b>−¥6.80</b></div>' : ''}
    </div>`;
  }
  function showQuestion(turn, past = false) {
    if (past) UI.add(UI.divider('回看退款前 · 当前净实付仍为 ¥63.20'));
    UI.add(UI.ask(turn.r.question, receipt(turn.i, turn.refunded)));
  }
  function showAnswer(turn, idx) {
    UI.add(UI.answer(turn.r.reply, idx, captions[turn.i], glyphs[turn.i]));
    if (turn.i === 3) UI.add(UI.event('打卡兑换待人工确认 · AI 可继续接待', 'amber'));
    if (turn.i === 4) UI.add(UI.event('漏发待办已保留 · 模拟提醒 1 次 · AI 已暂停', 'amber'));
  }
  function showFlow(turn, step, fresh = false, paused = false) {
    selected = turn;
    const {r} = turn;
    UI.flow(r.nodes, step, { fresh, paused, label: turn.i === 1 && session.refunded ? '回看退款前' : source(r) });
  }
  function stamp(ms) { return '00:' + String(Math.floor(ms/1000)).padStart(2,'0'); }

  // 逐帧由播放位置还原画面，暂停和拖动时没有滞后的定时回调。
  function renderWatch(force = false) {
    const i = starts.findLastIndex(s => pos >= s);
    const turn = {i, r:scene(i, i >= 2), refunded:i >= 2};
    const count = turn.r.nodes.length;
    const stage = intro ? count : Math.min(count, Math.floor((pos-starts[i]) / (durations[i]*0.34) * count));
    $('#seek').value = pos;
    $('progress').value = pos;
    $('#timer').innerHTML = stamp(pos) + ' <span>/ ' + stamp(length) + '</span>';
    const key = [i,stage,running,intro,pos===length].join('-');
    if (key === frame && !force) return;
    const fresh = force || current !== i || !frame;
    const wasComplete = selected && Number(frame.split('-')[1]) === selected.r.nodes.length;
    frame = key;
    current = i;
    if (fresh || (wasComplete && stage < count)) {
      $('#messages').replaceChildren();
      showQuestion(turn);
    }
    if (stage === count && (fresh || !wasComplete)) showAnswer(turn, 0);
    UI.reception(i === 4 && stage === count, i === 3 && stage === count);
    showFlow(turn, stage, fresh, !running && stage < count);
    player.innerHTML = running ? icon('pause',16)+'暂停' :
      (pos === length ? icon('replay',17)+'重新播放' : icon('play',16)+(pos === 0 ? '开始播放' : '继续播放'));
    $('#prev').disabled = i === 0;
    $('#next').disabled = i === 4;
    mark(i);
  }
  function tick(now) {
    if (!running) return;
    if (!last) last = now;
    pos = Math.min(length, pos + (now-last)*rate);
    last = now;
    if (pos >= length) running = false;
    renderWatch();
    if (running) raf = requestAnimationFrame(tick);
  }
  function playback(start, offset = pos, force = false) {
    cancelAnimationFrame(raf);
    pos = offset;
    if (start && pos === length) { pos = 0; force = true; }
    if (intro && start) force = true;
    if (start || force) intro = false;
    running = start;
    last = null;
    renderWatch(force);
    if (running) raf = requestAnimationFrame(tick);
  }
  function jump(i) {
    if (i >= 0 && i < 5) playback(true, starts[i], true);
  }
  function updateTry() {
    UI.reception(session.human, session.review);
    $('#state').innerHTML = `${icon('receipt',17)}本期净实付 <strong>${session.refunded ? '¥63.20' : '¥70.00'}</strong>
      <span>${session.refunded ? '已扣模拟退款 ¥6.80' : '昨日 ¥50 + 今日 ¥20'}</span>`;
    $('#attention').innerHTML = session.human ?
      '<div class="resume"><span>会话由人工接管</span><button id="resume">恢复 AI 接待</button></div>' : '';
    if ($('#resume')) $('#resume').onclick = () => {
      session.human = false;
      UI.add(UI.event('已恢复 AI 接待 · 漏发待办仍未解决'));
      if (selected?.i === 4) $('#source').textContent = '历史交接 · 已恢复接待';
      updateTry();
      UI.bottom();
    };
    mark(selected?.i ?? -1);
    UI.bottom();
  }
  function resetTry() {
    cancelAnimationFrame(raf);
    busy = session.refunded = session.human = session.review = session.notified = false;
    history = [];
    selected = null;
    $('#messages').replaceChildren();
    UI.add(`<div class="welcome">${UI.product()}<h3>从一条咨询开始</h3>
      <p>点击上方任意场景，发送顾客的问题。<br>对话和订单变化会保留在这里。</p></div>`);
    $('#source').textContent = '预设场景';
    $('#tabCount').textContent = '';
    $('#process').innerHTML = `<div class="starting-data">
      <h3>${icon('receipt',19)}顾客 A001 · 第 6 期</h3>
      <p>这是五个场景共用的模拟记录。</p>
      ${UI.details([['昨日订单 A01','¥50.00 · 已发货，已送 10P 试吃和贴纸'],['今日订单 A02','¥20.00 · 未发货'],['打卡 ID K2026','连续 21 天 · 未兑换']])}
      <p>选择场景后，可在这里查看每一步的处理依据。</p>
      </div>`;
    updateTry();
    UI.selectTab('chat');
  }
  function send(i) {
    if (busy || session.human) return;
    if (!history.length) $('#messages').replaceChildren();
    // 已存在的漏发待办只回看原记录，恢复接待后也不重复提醒。
    if (i === 4 && session.notified) {
      const at = history.findIndex(t => t.i === 4);
      UI.add(UI.event('回看原漏发待办 · 暂未解决，未重复提醒'));
      showFlow(history[at], undefined, true);
      $('#source').textContent = '原交接记录';
      updateTry();
      return;
    }
    const repeatedRefund = i === 2 && session.refunded;
    if (i === 2) session.refunded = true;
    const turn = { i, r:scene(i), refunded:session.refunded };
    const idx = history.push(turn) - 1;
    const count = turn.r.nodes.length;
    const past = i === 1 && session.refunded;
    if (repeatedRefund) UI.add(UI.divider('回看同一笔退款 · 不重复扣减'));
    if (i === 3 && session.review) UI.add(UI.divider('重新核验 · 沿用原待确认事项'));
    showQuestion(turn, past);
    busy = true;
    showFlow(turn,0,true);
    updateTry();
    let lastStage = 0;
    const start = performance.now();
    const advance = now => {
      const stage = Math.min(count, Math.floor((now-start)/330));
      if (stage !== lastStage) {
        showFlow(turn,stage);
        lastStage = stage;
      }
      if (stage < count) { raf = requestAnimationFrame(advance); return; }
      busy = false;
      if (i === 3) session.review = true;
      if (i === 4) session.human = session.notified = true;
      showAnswer(turn,idx);
      updateTry();
    };
    raf = requestAnimationFrame(advance);
  }

  function trial() {
    UI.modal('修改金额试算', `
      <p class="subtle">独立试算，不改对话。试试把退款从 2 元改到 2.01 元。假设此前还没送过 68 元档。</p>
      <div class="amounts">
        <label>昨日实付（元）<input inputmode="decimal" maxlength="10" id="prior" value="50.00"></label>
        <label>今日实付（元）<input inputmode="decimal" maxlength="10" id="paid" value="20.00"></label>
        <label>今日成功退款（元）<input inputmode="decimal" maxlength="10" id="refunded" value="${session.refunded?'6.80':'0.00'}"></label>
      </div>
      <div class="toggles">
        <label><input id="same" type="checkbox" checked>昨日订单同平台</label>
        <label><input id="sent" type="checkbox" checked>昨日已送 48 元档</label>
      </div>
      <div class="result" role="status" id="result"></div>
      <p class="subtle">同平台、同账号、同一期累计满 48 元送一次随机 10P 试吃和 2 张小贴纸，每满 68 元另送 25P。已送的不重复送。包邮按单笔满 48 元判断。</p>
      <button class="plain" id="restore">${icon('replay',15)}恢复原值</button>`);
    function recalc() {
      try {
        const { cents,preview } = GiftRules;
        const scope = { platform:'淘宝',period:6,buyer:'A001' };
        const earlier = { ...scope, id:'A01', paid:cents($('#prior').value), refunded:0, shipped:true,
          platform:$('#same').checked?'淘宝':'小红书', trial:Number($('#sent').checked), packs:0 };
        const today = { ...scope, id:'A02', paid:cents($('#paid').value), refunded:cents($('#refunded').value), shipped:false };
        const result = preview([earlier,today],scope);
        const {net,pending,shipping,history,trial,packs,sentTrial} = result;
        $('#result').innerHTML = `<h3>本期净实付 <strong>${money(net)}</strong></h3>
          <p>${money(history)} + ${money(today.paid)} − ${money(today.refunded)}
          ${$('#same').checked ? '' : '（跨平台，已排除昨日订单）'}</p>
          ${UI.details([['48 元档', '已送 ' + sentTrial + ' 份 · 本次 ' + trial + ' 份'],
            ['68 元档','本次 ' + packs + ' 份 · 共 ' + packs*25 + 'P'],
            ['今日净实付',money(pending) + (pending ? shipping.A02 ? ' · 包邮' : ' · 不包邮' : ' · 无有效待发订单')]])}`;
      } catch (e) {
        $('#result').innerHTML = '<p class="error">' + esc(e.message) + '</p>';
      }
    }
    all('#dialog input').forEach(input => input.oninput = recalc);
    $('#restore').onclick = () => {
      all('#dialog input').forEach(input => { input.value=input.defaultValue; input.checked=input.defaultChecked; });
      recalc();
    };
    recalc();
  }
  all('[data-scene]').forEach((button,i) => button.onclick = () => watch ? jump(i) : send(i));
  $('#tech').onclick = () => UI.tech(selected?.r);
  document.addEventListener('show-turn', ({detail:i}) => {
    if (watch) playback(false);
    else if (busy) return;
    else if (history[i]) {
      showFlow(history[i],undefined,true);
      if (history[i].i === 4 && !session.human) $('#source').textContent = '历史交接 · 已恢复接待';
      else if (history[i].i !== 1 && i !== history.length-1) $('#source').textContent = '历史处理记录';
      mark(history[i].i);
    }
    UI.selectTab('flow');
    const key = ['retrieve','activity','refund','checkin','handoff'][selected.i];
    const pin = $('#process details[data-key="'+key+'"]');
    if (pin) {
      pin.open = true;
      const list = $('#process');
      if (pin.getBoundingClientRect().bottom > list.getBoundingClientRect().bottom ||
          pin.getBoundingClientRect().top < list.getBoundingClientRect().top)
        list.scrollTop = pin.closest('.step').offsetTop - 10;
    }
  });
  if (watch) {
    player.onclick = () => playback(!running);
    $('#prev').onclick = () => jump(current-1);
    $('#next').onclick = () => jump(current+1);
    $('#replay').onclick = () => playback(true,0,true);
    $('#speed').onchange = e => {rate = Number(e.target.value);};
    $('#seek').oninput = e => playback(false,Number(e.target.value),true);
    for (const e of ['visibilitychange','pagehide']) {
      (e === 'pagehide' ? window : document).addEventListener(e, () => {
        if (running && (document.hidden || e === 'pagehide')) playback(false);
      });
    }
    document.addEventListener('click', e => {
      if (running && e.target.closest('#about, #tech, #process summary')) {
        // 原生 details 在 click 默认动作中切换，下一帧再重绘以保留展开状态。
        cancelAnimationFrame(raf);
        running = false;
        raf = requestAnimationFrame(() => renderWatch());
      }
    }, true);
    renderWatch(true);
  } else {
    $('#reset').onclick = resetTry;
    $('#trial').onclick = trial;
    resetTry();
  }
})();
