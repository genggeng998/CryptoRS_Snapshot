
(function () {
var TIPS = {"624a929":"在新标签页打开使用手册，并跳到这个模块的口径说明（说明已整份搬进手册）","d535ba0":"ENA/USDT:USDT &lt;div class=&quot;heat-tip&quot; hidden&gt;&lt;/div&gt;","74b939f":"ZEC/USDT:USDT &lt;div class=&quot;heat-tip&quot; hidden&gt;&lt;/div&gt;","4ec09c0":"WLD/USDT:USDT &lt;div class=&quot;heat-tip&quot; hidden&gt;&lt;/div&gt;","0195508":"TAO/USDT:USDT &lt;div class=&quot;heat-tip&quot; hidden&gt;&lt;/div&gt;","58a7c5f":"D（分位得分 &lt; 20，池内最后那一档）","1bbee46":"SKYAI/USDT:USDT &lt;div class=&quot;heat-tip&quot; hidden&gt;&lt;/div&gt;","55ad3f7":"HOME/USDT:USDT &lt;div class=&quot;heat-tip&quot; hidden&gt;&lt;/div&gt;","b9c5a3e":"STRK/USDT:USDT &lt;div class=&quot;heat-tip&quot; hidden&gt;&lt;/div&gt;","746fc06":"FRAX/USDT:USDT &lt;div class=&quot;heat-tip&quot; hidden&gt;&lt;/div&gt;","77a2d0b":"INIT/USDT:USDT &lt;div class=&quot;heat-tip&quot; hidden&gt;&lt;/div&gt;","c9f582f":"POWER/USDT:USDT &lt;div class=&quot;heat-tip&quot; hidden&gt;&lt;/div&gt;","b43df27":"MAGMA/USDT:USDT &lt;div class=&quot;heat-tip&quot; hidden&gt;&lt;/div&gt;","624c25f":"点击按 RS 排序：降序 → 升序 → 回到梯队（默认 = 梯队分组，组内综合分升序）","affa655":"RS = 昨日涨幅 − 基准 昨日涨幅（都用 T-1 那根日线的收盘价）","e963646":"完全稀释估值 = 总供应量 × 现价（换手率的分母）","475d791":"连续在榜 = 从今天往前数，该币**连续**出现在本榜的天数（断一天就归 1）； 与「累计上榜」不同，掉榜会清零；点一下按这列排序","75e3f2b":"该币在这个榜上累计上榜的天数（= 已归档的全部历史 + 最近 30 天明细）；点一下按这列排序","249cbb3":"累计平均排名（名次之和 ÷ 上榜次数，越小越靠前）；点一下按这列排序","b24c4e3":"连续在榜 8 天（从今天往前数，断一天就归 1）","21f5fd8":"属于 coin50 固定名单（50 个主流币）","e13668f":"连续在榜 7 天（从今天往前数，断一天就归 1）","51aadad":"连续在榜 1 天（从今天往前数，断一天就归 1）","2da9824":"累计上榜 1 天（已归档历史 + 最近 30 天明细） · 最好第 9 名 / 最差第 9 名 · 首次 2027-01-02 / 最近 2027-01-02","06ae108":"连续在榜 4 天（从今天往前数，断一天就归 1）","f21f69c":"连续在榜 6 天（从今天往前数，断一天就归 1）","d0067a7":"连续在榜 3 天（从今天往前数，断一天就归 1）","1ed0b08":"连续在榜 5 天（从今天往前数，断一天就归 1）","da5e14c":"连续在榜 2 天（从今天往前数，断一天就归 1）","343f2d2":"ADR = 最近 14 个交易日的平均振幅（(最高 − 最低) ÷ 收盘 的日均，%）· 点表头排序（升序 → 降序 → 还原）","576718b":"Vol_Rank（coin50）·T+1","1066c21":"累计上榜 81 天（已归档历史 + 最近 30 天明细） · 最高热度 0 / 最低热度 18 · 首次 2026-10-11 / 最近 2027-01-02","d0b83ac":"累计上榜 81 天（已归档历史 + 最近 30 天明细） · 最高热度 0 / 最低热度 12 · 首次 2026-10-11 / 最近 2027-01-02","2222217":"累计上榜 81 天（已归档历史 + 最近 30 天明细） · 最高热度 0 / 最低热度 13 · 首次 2026-10-11 / 最近 2027-01-02","2caf566":"RS = 昨日涨幅 − QQQ 昨日涨幅（都用 T-1 那根日线的收盘价）","21be26f":"RS = 昨日涨幅 − SPY 昨日涨幅（都用 T-1 那根日线的收盘价）"};
function textOf(el) {
var key = el.getAttribute('data-tip');
return key ? (TIPS[key] || '') : '';
}
function fix(root) {
var list = (root || document).querySelectorAll('[data-tip]');
for (var i = 0; i < list.length; i++) {
if (!list[i].title) { list[i].title = textOf(list[i]); }
}
}
window.crsFixTitles = fix;
document.addEventListener('mouseover', function (event) {
var el = event.target;
if (!el || !el.closest) { return; }
var host = el.closest('[data-tip]');
if (host && !host.title) { host.title = textOf(host); }
}, true);
if (document.readyState === 'loading') {
document.addEventListener('DOMContentLoaded', function () { fix(document); });
} else {
fix(document);
}
})();