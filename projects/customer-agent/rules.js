/* 金额始终是整数分。此文件也由跨语言回归直接加载。 */
(function (root) {
  'use strict';
  function cents(input) {
    const match = /^(\d{1,7})(?:\.(\d{0,2}))?$/.exec(String(input).trim());
    if (!match) throw Error('请输入非负金额，最多保留两位小数。');
    return Number(match[1]) * 100 + Number((match[2] || '').padEnd(2, '0'));
  }
  function preview(rows, scope) {
    const unique = new Map();
    for (const row of rows) {
      if (row.platform !== scope.platform) continue;
      if (unique.has(row.id)) {
        const old = unique.get(row.id);
        if (['buyer', 'period', 'paid', 'refunded', 'shipped', 'trial', 'packs'].some(k => old[k] !== row[k]))
          throw Error('同一订单存在冲突版本。');
      }
      unique.set(row.id, row);
    }
    let net = 0, pending = 0, sentTrial = 0, sentPacks = 0, history = 0;
    const shipping = {};
    for (const row of unique.values()) {
      if (row.buyer !== scope.buyer || row.period !== scope.period) continue;
      if (![row.paid, row.refunded].every(n => Number.isSafeInteger(n) && n >= 0))
        throw Error('请核对订单金额。');
      if (row.refunded > row.paid) throw Error('成功退款额不能超过该单实付。');
      const value = row.paid - row.refunded;
      net += value;
      if (row.shipped) {
        if (![row.trial, row.packs].every(n => Number.isSafeInteger(n) && n >= 0))
          throw Error('请先核对已发赠品。');
        history += value;
        sentTrial += row.trial;
        sentPacks += row.packs;
      } else {
        pending += value;
        shipping[row.id] = value >= 4800;
      }
    }
    if (!Object.keys(shipping).length) throw Error('没有匹配的待发订单。');
    return {
      net, pending, history, shipping, sentTrial, sentPacks,
      trial: pending ? Math.max(0, Number(net >= 4800) - sentTrial) : 0,
      packs: pending ? Math.max(0, Math.floor(net / 6800) - sentPacks) : 0
    };
  }
  const rules = { cents, preview };
  if (typeof module !== 'undefined') module.exports = rules;
  else root.GiftRules = rules;
})(globalThis);
