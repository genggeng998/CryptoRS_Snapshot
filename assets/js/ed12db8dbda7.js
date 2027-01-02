
(function () {
var body = document.getElementById('hot-watch-body');
if (!body) { return; }
var foot = document.getElementById('hot-watch-foot');
var payload = document.getElementById('tip-index');
var INDEX = null;
if (payload) {
try { INDEX = (JSON.parse(payload.textContent) || {}).coins || null; } catch (e) { INDEX = null; }
}
var KEY = (window.watchlist && window.watchlist.key) || 'btc_rs_watchlist';
var HOT_MIN = 10, WARM_MIN = 6;
var MARKS = {"VVV":"🚀","BAN":"🚀","HYPE":"🚀","SKYAI":"🚀","ENA":"🚀","POPCAT":"🆕","TURBO":"🆕","AAVE":"🚀","US":"🆕"};
var ADR = {"1000CHEEMS":6.5,"1000PEPE":5.95,"1000SHIB":4.6,"AAVE":6.29,"ACT":22.94,"ACU":11.27,"ADA":5.39,"AGT":15.78,"AIOT":19.66,"ALGO":8.93,"ALLO":10.54,"ARB":7.54,"ASTER":4.06,"AT":11.34,"ATOM":5.27,"AVAX":4.78,"AVNT":9.12,"BAN":17.44,"BANANA":22.73,"BANK":17.05,"BCH":4.96,"BICO":9.24,"BIGTIME":9.37,"BIRB":12.47,"BLESS":13.68,"BNB":3.58,"BTC":4.73,"BTW":45.86,"C98":11.55,"CAKE":7.09,"CAP":10.31,"CC":8.38,"CKB":10.1,"CLO":24.22,"COLLECT":12.68,"COW":10.37,"CRV":6.69,"CYPH":14.91,"DASH":7.06,"DIA":16.32,"DOGE":5.43,"DOT":5.88,"DYM":9.56,"EDEN":12.93,"ENA":9.21,"ENJ":11.42,"ETC":5.36,"ETH":4.87,"ETHFI":7.11,"EVAA":11.1,"FARTCOIN":8.87,"FF":13.28,"FHE":10.45,"FIGHT":22.39,"FIL":6.33,"FLUID":9.55,"FRAX":24.93,"GALA":9.67,"GRAM":6.39,"GWEI":13.03,"HBAR":5.43,"HOME":32.45,"HYPE":5.26,"ICNT":21.91,"ICP":5.79,"IMX":9.09,"INIT":29.67,"INJ":6.44,"IOTX":16.6,"JELLYJELLY":31.69,"JUP":5.91,"KOMA":14.84,"LINK":5.12,"LIT":10.17,"LTC":4.52,"M":13.75,"MAGMA":47.85,"MINA":8.56,"NEAR":7.62,"O":26.56,"ONDO":10.41,"PIEVERSE":12.92,"POL":4.98,"POPCAT":10.01,"POWER":18.38,"PRL":10.57,"PROVE":10.68,"PUMP":10.22,"QNT":6.53,"QNTX":5.62,"RED":14.37,"RENDER":6.42,"RIVER":18.61,"SEI":5.01,"SKYAI":63.03,"SNXX":8.42,"SOL":4.92,"SPELL":6.74,"STAR":17.65,"STRK":15.49,"STX":7.81,"SUI":5.62,"TAO":7.93,"TIA":6.85,"TLM":8.91,"TRIA":14.75,"TRUMP":6.36,"TRUST":19.77,"TRX":1.16,"TST":6.25,"TURBO":8.91,"UNI":6.56,"US":10.0,"USELESS":14.19,"VVV":9.79,"WLD":10.0,"WLFI":8.8,"XLM":4.77,"XMR":6.34,"XPL":8.36,"XRP":4.57,"YB":10.4,"ZAMA":9.27,"ZEC":10.89,"ZETA":33.74};

function badgesOf(ticker) {
if (!INDEX || !INDEX[ticker] || !INDEX[ticker].h) { return null; }
var html = window.crsTipBadges ? window.crsTipBadges(ticker) : '';
if (!html) { return null; }
var box = document.createElement('span');
box.innerHTML = html;                  // 页面自己生成的标记，不是用户输入
var list = box.querySelectorAll('.hot-badge');
if (!list.length) { return null; }
var nodes = [];
for (var i = 0; i < box.childNodes.length; i++) { nodes.push(box.childNodes[i]); }
return { count: list.length, nodes: nodes };
}
function read() {
try {
var raw = window.localStorage.getItem(KEY);
var list = raw ? JSON.parse(raw) : [];
return Object.prototype.toString.call(list) === '[object Array]' ? list : [];
} catch (e) { return []; }
}
function cell(tag, className, text) {
var node = document.createElement(tag);
if (className) { node.className = className; }
node.textContent = text;
return node;
}
function emptyRow(text) {
body.textContent = '';
var row = document.createElement('tr');
var box = cell('td', 'empty', text);
box.colSpan = 5;
row.appendChild(box);
body.appendChild(row);
}
function render() {
var watched = read(), rows = [], missing = 0, index;
for (index = 0; index < watched.length; index++) {
var badges = badgesOf(watched[index]);
if (!badges) { missing += 1; continue; }   // 今日没上榜 → 不列进行，只在表下计数
rows.push({ ticker: watched[index], heat: badges.count, badges: badges.nodes });
}
if (!rows.length) {
emptyRow(watched.length
? '自选里的币今日都没有上任何榜单（热度 0）'
: '★ 自选栏为空 —— 右键点击任意币名即可加入自选');
} else {
rows.sort(function (a, b) { return b.heat - a.heat || a.ticker.localeCompare(b.ticker); });
body.textContent = '';
for (index = 0; index < rows.length; index++) {
var row = rows[index], line = document.createElement('tr');
line.setAttribute('data-no-watch-mark', '');
line.appendChild(cell('td', '', (index + 1) + (index < 3 ? ' 🔥' : '')));
var symbol = cell('td', 'symbol', '');
var link = document.createElement('a');
link.className = 'symbol-link';
link.setAttribute('data-coin', row.ticker);
link.setAttribute('data-tip-ref', row.ticker);        // 悬停借同一份卡片
var rating = window.rsRating ? window.rsRating(row.ticker) : '';
if (rating) { link.setAttribute('data-rating', rating); }   // 评级颜色交给 CSS（同主榜）
link.textContent = row.ticker;
symbol.appendChild(link);
if (MARKS[row.ticker]) { symbol.appendChild(document.createTextNode(MARKS[row.ticker])); }
line.appendChild(symbol);
var heat = cell('td', row.heat >= HOT_MIN ? 'up' : (row.heat >= WARM_MIN ? 'warn' : ''), '');
heat.appendChild(cell('b', '', row.heat));
line.appendChild(heat);
var modules = cell('td', 'hot-modules', '');
for (var k = 0; k < row.badges.length; k++) { modules.appendChild(row.badges[k]); }
line.appendChild(modules);
var adrVal = ADR[row.ticker];
var hasAdr = (adrVal !== undefined && adrVal !== null);
var adrCell = cell('td', hasAdr ? 'adr' : 'adr none', hasAdr ? adrVal.toFixed(1) + '%' : '—');
adrCell.setAttribute('data-v', hasAdr ? String(adrVal) : '');
line.appendChild(adrCell);
body.appendChild(line);
}
if (window.crsFixLinks) { window.crsFixLinks(body); }
}
if (foot) {
foot.textContent = missing ? (missing + ' 个自选今日未上榜（热度 0，不列出）') : '';
foot.hidden = !missing;
}
}
window.addEventListener('crs-watchlist-changed', render);
window.addEventListener('storage', function (event) {
if (!event.key || event.key === KEY) { render(); }
});
render();
})();