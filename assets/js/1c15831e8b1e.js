
(function () {
var CYCLE = {"dates":["2026-09-19","2026-09-20","2026-09-21","2026-09-22","2026-09-23","2026-09-24","2026-09-25","2026-09-26","2026-09-27","2026-09-28","2026-09-29","2026-09-30","2026-10-01","2026-10-02","2026-10-03","2026-10-04","2026-10-05","2026-10-06","2026-10-07","2026-10-08","2026-10-09","2026-10-10","2026-10-11","2026-10-12","2026-10-13","2026-10-14","2026-10-15","2026-10-16","2026-10-17","2026-10-18","2026-10-19","2026-10-20","2026-10-21","2026-10-22","2026-10-23","2026-10-24","2026-10-25","2026-10-26","2026-10-27","2026-10-28","2026-10-29","2026-10-30","2026-10-31","2026-11-01","2026-11-02","2026-11-03","2026-11-04","2026-11-05","2026-11-06","2026-11-07","2026-11-08","2026-11-10","2026-11-11","2026-11-12","2026-11-13","2026-11-14","2026-11-15","2026-11-16","2026-11-17","2026-11-18","2026-11-19","2026-11-20","2026-11-21","2026-11-22","2026-11-23","2026-11-24","2026-11-25","2026-11-26","2026-11-27","2026-11-28","2026-11-29","2026-11-30","2026-12-01","2026-12-02","2026-12-03","2026-12-04","2026-12-05","2026-12-07","2026-12-08","2026-12-09","2026-12-10","2026-12-11","2026-12-12","2026-12-13","2026-12-14","2026-12-15","2026-12-16","2026-12-17","2026-12-18","2026-12-19"],"scores":[53.92,53.24,55.09,56.99,54.63,55.13,54.81,55.78,54.68,55.55,54.93,54.1,52.83,52.51,50.46,50.11,52.38,54.9,46.52,44.69,44.07,46.35,47.79,49.69,42.93,45.68,51.02,58.3,52.67,50.81,53.78,53.53,59.31,57.42,51.88,49.9,50.99,52.35,51.08,52.0,50.11,42.78,40.52,42.06,42.33,39.63,41.66,50.91,45.63,40.15,39.72,40.06,38.24,36.66,33.28,28.03,23.28,24.14,25.37,24.73,25.5,22.16,26.46,27.61,26.34,25.47,24.89,26.47,29.73,25.86,24.66,27.27,30.72,26.61,23.25,19.79,16.04,16.52,17.52,16.77,17.29,16.71,18.44,20.25,19.3,16.87,17.08,18.94,22.26,25.82],"zones":[["周期底部区",0.0,20.0],["偏底部",20.0,35.0],["中性",35.0,65.0],["偏顶部",65.0,80.0]],"current":25.82,"state":"偏底部"};
if (!CYCLE) { return; }
function draw() {
var node = document.getElementById('cycle-chart');
if (!node) { return; }
if (!window.echarts) {
node.innerHTML = '<div class="chart-fallback">ECharts 未加载（需要联网从 CDN 取库），周期分走势暂不可用。</div>';
return;
}
if (!CYCLE.scores || CYCLE.scores.length < 2) {
node.innerHTML = '<div class="chart-fallback">周期分走势从今天开始累积，明天起显示趋势。</div>';
return;
}
var bands = CYCLE.zones.map(function (zone) {
return [{ yAxis: zone[1], itemStyle: { color: {"周期底部区":"rgba(63,191,127,0.10)","偏底部":"rgba(63,191,127,0.05)","中性":"rgba(255,255,255,0.02)","偏顶部":"rgba(224,96,95,0.05)","周期顶部区":"rgba(224,96,95,0.10)"}[zone[0]] } }, { yAxis: zone[2] }];
});
var chart = crsCharts.init(node, null, { renderer: 'canvas' });
chart.setOption({
backgroundColor: 'transparent',
grid: { left: 34, right: 12, top: 12, bottom: 22 },
tooltip: {
trigger: 'axis',
formatter: function (params) {
return params[0].axisValue + '　周期分 ' + params[0].value;
}
},
xAxis: {
type: 'category', data: CYCLE.dates,
axisLabel: { color: '#89949b', fontSize: 9, interval: Math.max(0, Math.ceil(CYCLE.dates.length / 8) - 1) },
axisLine: { lineStyle: { color: '#38434a' } }
},
yAxis: {
type: 'value', min: 0, max: 100, interval: 20,
axisLabel: { color: '#89949b', fontSize: 9 },
splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } }
},
series: [{
type: 'line', data: CYCLE.scores, smooth: true, showSymbol: false,
lineStyle: { width: 2, color: '#cfe0e8' },
areaStyle: { color: 'rgba(207,224,232,0.10)' },
markArea: { silent: true, data: bands },
markLine: CYCLE.current === null ? undefined : {
silent: true, symbol: 'none', label: { show: false },
data: [{ yAxis: CYCLE.current, lineStyle: { color: '#d8a13c', type: 'dashed', width: 1 } }]
}
}]
});
function syncSize() {
if (node.clientWidth > 0 && node.clientHeight > 0) { chart.resize(); }
}
crsCharts.onResize(syncSize);
var panel = node.closest('.tab-panel');
if (panel && window.MutationObserver) {
crsCharts.watchPanel(panel, syncSize);
}
}
if (document.readyState === 'complete') { draw(); } else { window.addEventListener('load', draw); }
})();