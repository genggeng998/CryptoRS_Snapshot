
(function () {
var DATA = {"dates":["2026-12-03","2026-12-04","2026-12-05","2026-12-06","2026-12-07","2026-12-08","2026-12-09","2026-12-10","2026-12-11","2026-12-12","2026-12-13","2026-12-14","2026-12-15","2026-12-16","2026-12-17","2026-12-18","2026-12-19","2026-12-20","2026-12-21","2026-12-22","2026-12-23","2026-12-24","2026-12-25","2026-12-26","2026-12-27","2026-12-28","2026-12-29","2026-12-30","2026-12-31","2027-01-01"],"level":[21.84565,7.033345,10.7,21.75926,23.81582,30.190459999999998,30.45453,25.555530000000005,30.6306,33.277755,33.882975,28.457935,27.478255,34.26089,40.76575,54.059400000000004,56.907205,49.897965,40.887825,53.108115,55.459179999999996,60.349999999999994,62.11958,56.736850000000004,47.39362,47.523385,45.92232,53.02632,46.946945,38.91093],"slope":[-1.5430600000000023,-14.365200000000002,-15.982880000000002,-4.595919999999999,-13.194480000000002,-2.4218200000000003,-3.6,-10.84234,-3.4234599999999986,5.65076,16.697100000000002,21.77194,17.1304,12.246379999999998,16.107120000000002,21.71054,23.752580000000002,20.859640000000002,5.644519999999997,9.021040000000003,9.704720000000002,21.02806,27.000039999999995,14.718520000000002,1.8995599999999948,-9.340240000000001,-10.199180000000002,1.9155000000000006,6.196420000000002,-7.797660000000006],"slopeNorm":[48.071175,32.043499999999995,30.0214,44.255100000000006,33.506899999999995,46.972725000000004,45.49999999999999,36.447075,45.720675,57.063449999999996,70.871375,77.214925,71.41300000000001,65.30797500000001,70.13390000000001,77.138175,79.690725,76.07455,57.05565,61.27629999999999,62.1309,76.28507499999999,83.75005,68.39815,52.374449999999996,38.3247,37.251025,52.394375000000004,57.74552500000001,40.25292499999999],"turnover":[2.982015696878961,2.2132686462015947,1.957160503455106,0.906088553243264,1.0116852403998442,0.6877156940188585,0.8883648779274829,0.7147204595368644,0.6642529205208557,0.4283636570556652,0.44099376317105327,0.6861151880025792,0.9021551199233142,0.8066419456676359,0.825711113866998,0.7693906163126787,0.5605059178359788,0.48680385548689986,0.6378287051499776,0.8277840759953073,0.671619724622551,0.9358451494844322,0.7903744368056262,0.5644413232279971,0.5962400880393288,0.8452239533845688,0.8330886342031973,0.9765875001815001,1.1961843244820418,0.7413373147055646],"turnoverNorm":[99.4005232292987,73.77562154005317,65.23868344850354,30.202951774775467,33.722841346661475,22.92385646729528,29.612162597582763,23.824015317895476,22.141764017361858,14.278788568522174,14.699792105701775,22.870506266752642,30.07183733077714,26.888064855587864,27.5237037955666,25.64635387708929,18.683530594532627,16.226795182896662,21.260956838332586,27.592802533176915,22.387324154085032,31.194838316147738,26.34581456018754,18.814710774266572,19.87466960131096,28.174131779485627,27.769621140106576,32.55291667271667,39.87281081606806,24.71124382351882],"turnoverColors":["#d32f2f","#e65100","#e65100","#43a047","#43a047","#42a5f5","#43a047","#42a5f5","#42a5f5","#42a5f5","#42a5f5","#42a5f5","#43a047","#43a047","#43a047","#42a5f5","#42a5f5","#42a5f5","#42a5f5","#43a047","#42a5f5","#43a047","#42a5f5","#42a5f5","#42a5f5","#43a047","#43a047","#43a047","#43a047","#42a5f5"],"turnoverTip":["放量异常","明显放量","明显放量","正常","正常","缩量","正常","缩量","缩量","缩量","缩量","缩量","正常","正常","正常","缩量","缩量","缩量","缩量","正常","缩量","正常","缩量","缩量","缩量","正常","正常","正常","正常","缩量"],"divergenceMarks":[{"i":1,"kind":"底背离","strong":false,"label":"潜在底背离","text":"强度 3.87 · 还差 2.85% 创 60 日新低 · 待确认"},{"i":22,"kind":"顶背离","strong":true,"label":"顶背离","text":"强度 2.64 · 中等（8 天前确认）"},{"i":23,"kind":"顶背离","strong":false,"label":"潜在顶背离","text":"强度 1.90 · 已突破极值 0.00% · 待确认"},{"i":24,"kind":"顶背离","strong":true,"label":"顶背离","text":"强度 6.59 · 中等（6 天前确认）"},{"i":28,"kind":"顶背离","strong":false,"label":"潜在顶背离","text":"强度 10.91 · 已突破极值 0.00% · 待确认"}],"amount":[-0.010248195425886064,0.28675014052148495,0.7531834292827546,0.8357464911998602,1.0122873249556044,1.010213641106239,1.197204148496354,0.2639010255313541,-0.1153293720084958,-0.414979483663085,-0.4881857309886367,-0.5425061523514246,-0.5266511143748509,-0.5565917856620717,-0.45722296679376284,-0.341999599494734,-0.1415038810324999,-0.048456800581836434,0.023519287555027635,-0.020718906095977596,-0.010593813262865015,-0.015787163302607876,-0.050721884899378344,-0.1020752396164708,-0.12053485895610838,-0.12190099408186472,-0.15817446797448165,-0.1400157689616497,-0.15270988432973975,-0.1660310392713762],"amountNorm":[48.97518045741139,78.6750140521485,100.0,100.0,100.0,100.0,100.0,76.3901025531354,38.46706279915042,8.502051633691499,1.1814269011363288,0.0,0.0,0.0,4.277703320623716,15.800040050526597,35.84961189675001,45.154319941816354,52.35192875550276,47.92810939040224,48.9406186737135,48.42128366973921,44.92781151006216,39.792476038352916,37.94651410438916,37.80990059181353,34.18255320255184,35.99842310383503,34.72901156702603,33.39689607286238],"volumeText":["$230.18B","$185.86B","$172.71B","$83.84B","$94.12B","$64.52B","$83.12B","$67.16B","$60.55B","$37.95B","$38.67B","$58.11B","$75.70B","$67.30B","$69.53B","$64.66B","$47.78B","$41.40B","$53.35B","$68.51B","$55.91B","$69.76B","$54.32B","$35.45B","$36.01B","$48.59B","$47.23B","$53.61B","$64.86B","$40.35B"],"temperature":[33.36304549019607,4.648891294117646,6.042352941176471,29.23158431372549,15.374821647058821,38.081819607843144,36.697315294117644,18.866195450980396,37.05698666666667,56.12697933333333,70.30913352941178,66.09674952941177,65.33605682352942,66.56393074509805,75.65340588235293,85.97553411764706,88.18677094117648,82.74430223529413,62.02682286274509,76.46774796078432,79.2960114509804,90.86,92.2340268235294,87.64165796078434,55.98706666666665,32.87381239215686,31.053478901960787,59.98434352941177,67.54100466666668,29.655727058823523],"leverage":{"values":[50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,56.0,69.1,70.0,38.5,75.7,76.0,72.5,65.9,80.0,70.5,56.0,62.9,47.3,46.1,45.0,70.4,73.1,55.6,65.0,63.4,58.0],"colors":["#43a047","#43a047","#43a047","#43a047","#43a047","#43a047","#43a047","#43a047","#43a047","#43a047","#b85c5c","#b85c5c","#42a5f5","#b85c5c","#b85c5c","#b85c5c","#b85c5c","#b85c5c","#b85c5c","#43a047","#b85c5c","#43a047","#43a047","#43a047","#b85c5c","#b85c5c","#43a047","#b85c5c","#b85c5c","#43a047"],"bands":["正常","正常","正常","正常","正常","正常","正常","正常","正常","正常","偏热","偏热","偏冷","偏热","偏热","偏热","偏热","偏热","偏热","正常","偏热","正常","正常","正常","偏热","偏热","正常","偏热","偏热","正常"],"label":"杠杆偏冷","band":"偏冷","color":"#42a5f5","heat":39.4,"live":true,"liveNote":"当日（2027-01-02 进行中）杠杆热度 39.4/100 偏冷 · 量比 9.345 · 基差 -0.036%","detail":"T-1 结算日 2027-01-01 · 量比热度 63×0.6 + 基差 -0.057%（基差热度 50）×0.4 = 58.0","haveDays":30},"advance":{"delta":[-81,-132,-4,58,6,9,54,-49,-10,0,26,-42,-12,19,76,60,55,-47,-56,74,-20,63,31,-26,-32,-29,-8,53,-40,-40],"up":[34,9,73,83,60,57,82,25,47,45,60,32,52,66,94,81,76,25,26,93,39,82,62,35,31,39,48,84,37,31],"down":[115,141,77,25,54,48,28,74,57,45,34,74,64,47,18,21,21,72,82,19,59,19,31,61,63,68,56,31,77,71],"flat":[0,0,0,0,0,0,0,0,1,0,0,1,0,3,0,0,1,2,0,0,1,0,0,0,0,1,0,0,0,0],"axisMax":140,"haveDays":30,"days":35,"basisDay":"2027-01-01","title":"涨跌家数（基于 T-1 结算数据）","short":"涨跌家数","upColor":"#5aa87a","downColor":"#d32f2f","zeroColor":"rgba(200,210,216,0.45)"},"advanceCoin50":{"delta":[-33,-47,-11,32,-10,-4,34,-38,-17,2,27,-39,-12,2,39,36,35,-32,-33,39,-22,35,11,-25,-29,-20,-21,36,-30,-29],"up":[8,1,19,38,16,19,39,2,11,19,32,1,16,22,42,38,37,4,3,41,9,38,26,6,4,10,9,39,7,6],"down":[41,48,30,6,26,23,5,40,28,17,5,40,28,20,3,2,2,36,36,2,31,3,15,31,33,30,30,3,37,35],"flat":[0,0,0,0,0,0,0,0,1,0,0,1,0,2,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0],"axisMax":50,"haveDays":30,"days":35,"basisDay":"2027-01-01","title":"coin50 涨跌家数（基于 T-1 结算数据）","short":"coin50 涨跌家数","upColor":"#5aa87a","downColor":"#d32f2f","zeroColor":"rgba(200,210,216,0.45)"},"etf":[{"symbol":"BTC","dates":["2026-11-18","2026-11-19","2026-11-20","2026-11-23","2026-11-24","2026-11-25","2026-11-27","2026-11-30","2026-12-01","2026-12-02","2026-12-03","2026-12-04","2026-12-07","2026-12-08","2026-12-09","2026-12-10","2026-12-11","2026-12-14","2026-12-15","2026-12-16","2026-12-17","2026-12-18","2026-12-21","2026-12-22","2026-12-23","2026-12-24","2026-12-28","2026-12-29","2026-12-30","2026-12-31"],"values":[-306.4,-582.2,-669.2,-569.7,-231.5,-453.1,-389.1,-423.4,-314.4,190.2,-715.6,-535.6,213.9,418.1,177.1,-41.3,-197.2,-293.1,-254.1,-281.6,-89.3,12.7,-216.7,-77.4,19.8,281.7,147.9,-12.7,53.2,-32.4]},{"symbol":"ETH","dates":["2026-11-18","2026-11-19","2026-11-20","2026-11-23","2026-11-24","2026-11-25","2026-11-27","2026-11-30","2026-12-01","2026-12-02","2026-12-03","2026-12-04","2026-12-07","2026-12-08","2026-12-09","2026-12-10","2026-12-11","2026-12-14","2026-12-15","2026-12-16","2026-12-17","2026-12-18","2026-12-21","2026-12-22","2026-12-23","2026-12-24","2026-12-28","2026-12-29","2026-12-30","2026-12-31"],"values":[-39.8,-131.2,-97.3,-84.9,-64.1,-68.5,-69.3,-130.8,-0.5,-8.2,-155.3,-70.0,-33.5,-10.4,6.1,19.0,-3.0,-46.5,14.0,-12.0,49.3,43.0,26.6,-32.5,-13.7,36.4,-9.7,-20.0,21.9,-19.4]}]};
var PANEL_BG = '#1b2227';
function rawFmt(v, digits, suffix) {
return (v === null || v === undefined) ? '-' : v.toFixed(digits) + (suffix || '');
}
function draw(attempt) {
if (!window.echarts) {
if (attempt < 60) { setTimeout(function () { draw(attempt + 1); }, 500); }
return;
}
var rows = [];
for (var i = 0; i < DATA.dates.length; i++) {
rows.push({
level: DATA.level[i], slope: DATA.slope[i], turnover: DATA.turnover[i], amount: DATA.amount[i],
temp: DATA.temperature[i]
});
}
var host = document.getElementById('capital-chart');
if (host) {
var LEV = DATA.leverage || null;
var hasLev = !!(LEV && LEV.haveDays > 0);
var adBands = [];
if (DATA.advance && DATA.advance.haveDays > 0) {
adBands.push({ info: DATA.advance, label: '📊 ' + DATA.advance.title });
}
if (DATA.advanceCoin50 && DATA.advanceCoin50.haveDays > 0) {
adBands.push({ info: DATA.advanceCoin50, label: '💰 ' + DATA.advanceCoin50.title });
}
var MAIN_TOP = 44, MAIN_H = 204, LEV_TOP = 296, LEV_H = 84;
var AD_H = LEV_H;
var LEV_BOTTOM = LEV_TOP + LEV_H;
var adTop = (hasLev ? LEV_BOTTOM : MAIN_TOP + MAIN_H) + 56;
adBands.forEach(function (band) { band.top = adTop; adTop += AD_H + 56; });
var bottom = adBands.length
? adBands[adBands.length - 1].top + AD_H + 30
: (hasLev ? LEV_BOTTOM + 32 : 300);
host.style.height = bottom + 'px';
var chart = echarts.getInstanceByDom(host) || crsCharts.init(host, null, { renderer: 'canvas' });
var hasLower = hasLev || adBands.length > 0;
var mainAxis = {
type: 'category', data: DATA.dates, boundaryGap: true, gridIndex: 0,
axisLine: { lineStyle: { color: '#38434a' } },
axisTick: { show: !hasLower },
axisLabel: { show: !hasLower, color: '#89949b', fontSize: 10, formatter: function (v) { return v.slice(5); } }
};
var axis100 = {
type: 'value', min: 0, max: 100, interval: 20,
splitLine: { lineStyle: { color: 'rgba(255,255,255,0.07)' } },
axisLabel: { color: '#89949b', fontSize: 10, formatter: '{value}' }
};
var xAxes = [mainAxis];
var yAxes = [axis100];
var grids = [{ left: 46, right: 46, top: MAIN_TOP, height: MAIN_H }];
var graphics = [];
var levIdx = -1;
adBands.forEach(function (band, k) {
band.last = (k === adBands.length - 1);
});
if (hasLev) {
levIdx = grids.length;
xAxes.push({
type: 'category', data: DATA.dates, boundaryGap: true, gridIndex: levIdx,
axisLine: { lineStyle: { color: '#38434a' } },
axisTick: { show: !hasLower },                                 // 日期行留给最下面那条带
axisLabel: { show: !hasLower, color: '#89949b', fontSize: 10, formatter: function (v) { return v.slice(5); } }
});
yAxes.push({
type: 'value', min: 0, max: 100, interval: 20, gridIndex: levIdx,
splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
axisLabel: { color: '#89949b', fontSize: 10 },
axisLine: { show: false }
});
grids.push({ left: 46, right: 46, top: LEV_TOP, height: LEV_H });
var levFill = '#c9d4da';
if (LEV && LEV.color && (LEV.band === '偏热' || LEV.band === '过热'
|| LEV.band === '偏冷' || LEV.band === '出清')) {
levFill = LEV.color;
}
graphics.push({
type: 'text', left: 46, top: LEV_TOP - 20,
style: {
text: '⚖️ 杠杆热度（合约/现货量比 + 基差 · 独立模块，不进温度计 · 折线只到 T-1 结算日）'
+ (LEV.band ? '  现 ' + (LEV.heat === null ? '-' : LEV.heat.toFixed(1)) + ' · ' + LEV.band
+ (LEV.live ? '（当日进行中）' : '') : ''),
fill: levFill, fontSize: 11, fontWeight: 600
}
});
}
adBands.forEach(function (band) {
var info = band.info;
band.idx = grids.length;
xAxes.push({
type: 'category', data: DATA.dates, boundaryGap: true, gridIndex: band.idx,
axisLine: { lineStyle: { color: '#38434a' } },
axisTick: { show: band.last },
axisLabel: { show: band.last, color: '#89949b', fontSize: 10, formatter: function (v) { return v.slice(5); } }
});
yAxes.push({
type: 'value', min: 0, max: info.axisMax, splitNumber: 4, gridIndex: band.idx,
splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
axisLabel: { color: '#89949b', fontSize: 10 },
axisLine: { show: false }
});
grids.push({ left: 46, right: 46, top: band.top, height: AD_H });
graphics.push({
type: 'text', left: 46, top: band.top - 20,
style: {
text: band.label + '  绿 = 净上涨 / 红 = 净下跌（Delta = 上涨 − 下跌，全部画在零轴上方）'
+ (info.basisDay ? '  最新 ' + info.basisDay : ''),
fill: '#c9d4da', fontSize: 11, fontWeight: 600
}
});
});
function marksOf(kind, strong) {
return (DATA.divergenceMarks || []).filter(function (m) {
return m.kind === kind && m.strong === strong;
}).map(function (m) {
return { value: [m.i, DATA.level[m.i]] };   // y 直接取当天的广度水平 ⇒ 正好落在白线上
});
}
var marksSeries = (DATA.divergenceMarks && DATA.divergenceMarks.length) ? [
{ name: '顶背离', type: 'scatter', z: 6, silent: true, symbolSize: 11,
data: marksOf('顶背离', true),
itemStyle: { color: '#e0605f', borderColor: PANEL_BG, borderWidth: 1 } },
{ name: '底背离', type: 'scatter', z: 6, silent: true, symbolSize: 11,
data: marksOf('底背离', true),
itemStyle: { color: '#3fbf7f', borderColor: PANEL_BG, borderWidth: 1 } },
{ name: '潜在顶背离', type: 'scatter', z: 5, silent: true, symbol: 'emptyCircle', symbolSize: 9,
data: marksOf('顶背离', false),
itemStyle: { color: 'rgba(224,96,95,0.75)', borderColor: 'rgba(224,96,95,0.75)', borderWidth: 1.6 } },
{ name: '潜在底背离', type: 'scatter', z: 5, silent: true, symbol: 'emptyCircle', symbolSize: 9,
data: marksOf('底背离', false),
itemStyle: { color: 'rgba(63,191,127,0.75)', borderColor: 'rgba(63,191,127,0.75)', borderWidth: 1.6 } }
] : [];
chart.setOption({
animation: false,
backgroundColor: 'transparent',
grid: grids,
graphic: graphics,
legend: {
top: 6, left: 'center', itemGap: 16, textStyle: { color: '#89949b', fontSize: 11 },
data: ['广度水平', '广度斜率', '换手率', '成交额']
},
tooltip: {
trigger: 'axis', backgroundColor: PANEL_BG, borderColor: '#38434a', textStyle: { color: '#d9dfe2', fontSize: 12 },
formatter: function (items) {
if (!items.length) { return ''; }
var i = items[0].dataIndex;
var row = rows[i] || {};
var lines = ['<b>' + DATA.dates[i] + '</b>'];
lines.push('广度水平：' + rawFmt(row.level, 1, '%'));
lines.push('广度斜率：' + (row.slope === null || row.slope === undefined ? '-' : (row.slope > 0 ? '+' : '') + row.slope.toFixed(1)));
if (row.turnover === null || row.turnover === undefined || row.amount === null || row.amount === undefined) {
lines.push('换手率：-（该日成交额还没结算：UTC 全天额要到次日 00:00Z 才出）');
lines.push('成交额：-');
} else {
var tipCol = (DATA.turnoverColors || [])[i] || '#888888';
lines.push('换手率：' + rawFmt(row.turnover, 2, 'x') + (DATA.turnoverTip[i]
? '（<span style="color:' + tipCol + '">' + DATA.turnoverTip[i] + '</span>）' : ''));
lines.push('成交额：' + ((DATA.volumeText && DATA.volumeText[i]) || '-') + '（近7日均值 / 前7日均值：'
+ (row.amount * 100).toFixed(1) + '%）');
}
if (row.temp !== null && row.temp !== undefined) { lines.push('温度：' + row.temp.toFixed(1) + ' / 100'); }
if (LEV && LEV.values[i] !== null && LEV.values[i] !== undefined) {
lines.push('杠杆热度：' + LEV.values[i].toFixed(1) + ' / 100'
+ (LEV.bands[i] ? '（' + LEV.bands[i] + '）' : ''));
}
adBands.forEach(function (band) {
var info = band.info;
var upCount = (info.up || [])[i], downCount = (info.down || [])[i], flatCount = (info.flat || [])[i];
var delta = (info.delta || [])[i];
if (delta === null || delta === undefined) {
lines.push(info.short + '：-（该日无数据）');
return;
}
lines.push(info.short + '：<span style="color:' + info.upColor + '">上涨 ' + upCount + ' 个</span>'
+ ' / <span style="color:' + info.downColor + '">下跌 ' + downCount + ' 个</span>'
+ ' / 平盘 ' + flatCount + ' 个'
+ ' / Delta <span style="color:' + (delta >= 0 ? info.upColor : info.downColor) + '">'
+ (delta > 0 ? '+' : '') + delta + '</span>');
});
(DATA.divergenceMarks || []).forEach(function (m) {
if (m.i !== i) { return; }
lines.push('<span style="color:' + (m.kind === '顶背离' ? '#e0605f' : '#3fbf7f') + '">'
+ m.label + '</span>：' + m.text);
});
return lines.join('<br>');
}
},
xAxis: xAxes,
yAxis: yAxes,
series: [
{
name: '换手率', type: 'bar', barWidth: '46%', z: 1,
data: DATA.turnoverNorm.map(function (v, i) { return { value: v, itemStyle: { color: DATA.turnoverColors[i] } }; }),
itemStyle: { opacity: 0.55 }
},
{ name: '广度水平', type: 'line', smooth: true, showSymbol: false, z: 4,
lineStyle: { color: 'rgba(214,222,227,0.92)', width: 2 }, itemStyle: { color: 'rgba(214,222,227,0.92)' },
data: DATA.level },
{ name: '广度斜率', type: 'line', smooth: true, showSymbol: false, z: 3,
lineStyle: { color: '#c9873c', width: 1.6 }, itemStyle: { color: '#c9873c' },
data: DATA.slopeNorm },
{ name: '成交额', type: 'line', smooth: true, showSymbol: false, z: 2,
lineStyle: { color: '#5aa87a', width: 1.6 }, itemStyle: { color: '#5aa87a' },
data: DATA.amountNorm },
].concat(marksSeries).concat(hasLev ? [{
name: '杠杆热度', type: 'bar', xAxisIndex: levIdx, yAxisIndex: levIdx, barWidth: '46%', z: 1,
data: (LEV.values || []).map(function (v, i) {
return { value: v, itemStyle: { color: (LEV.colors || [])[i] || '#5c666e', opacity: 0.85 } };
}),
silent: true
}] : []).concat(adBands.map(function (band) {
var info = band.info;
return {
name: info.short, type: 'bar', xAxisIndex: band.idx, yAxisIndex: band.idx,
barWidth: '46%', z: 2, silent: true,
data: (info.delta || []).map(function (v) {
if (v === null || v === undefined) { return null; }
return {
value: Math.abs(v),
itemStyle: { color: v > 0 ? info.upColor : (v < 0 ? info.downColor : info.zeroColor) }
};
}),
itemStyle: { opacity: 0.85 }
};
}))
});
var fit = function () { if (chart.getDom().clientWidth > 0 && chart.getDom().clientHeight > 0) { chart.resize(); } };
crsCharts.onResize(fit);
[60, 300, 800].forEach(function (ms) { setTimeout(fit, ms); });
}
(DATA.etf || []).forEach(function (asset) {
var box = document.getElementById('etf-chart-' + asset.symbol);
if (!box) { return; }
var chart = echarts.getInstanceByDom(box) || crsCharts.init(box, null, { renderer: 'canvas' });
chart.setOption({
animation: false, backgroundColor: 'transparent',
grid: { left: 56, right: 18, top: 26, bottom: 28 },
tooltip: {
trigger: 'axis', backgroundColor: PANEL_BG, borderColor: '#38434a', textStyle: { color: '#d9dfe2', fontSize: 12 },
formatter: function (items) {
if (!items.length) { return ''; }
var v = items[0].value;
if (v === null || v === undefined) { return '<b>' + items[0].axisValue + '</b><br>' + asset.symbol + '：休市'; }
var label = v > 0 ? '净流入' : (v < 0 ? '净流出' : '无明显流入流出');
var sign = v > 0 ? '+' : '';
return '<b>' + items[0].axisValue + '</b><br>' + asset.symbol + ' ' + label + '：' + sign + (v / 100).toFixed(2) + ' 亿美元';
}
},
xAxis: { type: 'category', data: asset.dates, axisLine: { lineStyle: { color: '#38434a' } },
axisLabel: { color: '#89949b', fontSize: 9, formatter: function (v) { return v.slice(5); } } },
yAxis: { type: 'value', splitLine: { lineStyle: { color: 'rgba(255,255,255,0.07)' } },
axisLabel: { color: '#89949b', fontSize: 10, formatter: function (v) { return (v / 100).toFixed(1) + '亿'; } } },
series: [{
type: 'bar', barWidth: '62%',
data: asset.values.map(function (v) {
var color = v > 0 ? '#5aa87a' : (v < 0 ? '#c0605f' : '#5c666e');
return { value: v, itemStyle: { color: color, opacity: 0.85 } };
}),
markLine: { silent: true, symbol: 'none', label: { show: false },
lineStyle: { color: 'rgba(200,210,216,0.35)', type: 'dashed', width: 1 }, data: [{ yAxis: 0 }] }
}]
});
var fitOne = function () { if (chart.getDom().clientWidth > 0 && chart.getDom().clientHeight > 0) { chart.resize(); } };
crsCharts.onResize(fitOne);
[60, 300, 800].forEach(function (ms) { setTimeout(fitOne, ms); });
});
}
draw(0);
})();