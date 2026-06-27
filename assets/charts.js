// assets/charts.js
(function() {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var accent2 = style.getPropertyValue('--accent2').trim();
  var ink = style.getPropertyValue('--ink').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();
  var bg2 = style.getPropertyValue('--bg2').trim();
  var green = style.getPropertyValue('--green').trim();
  var orange = style.getPropertyValue('--orange').trim();
  var purple = style.getPropertyValue('--purple').trim();

  // --- Chart 1: Radar - Top 10院校综合对比 ---
  var chartRadar = echarts.init(document.getElementById('chart-radar'), null, { renderer: 'svg' });
  chartRadar.setOption({
    legend: {
      data: ['天津职业大学', '山东医专', '山东商职', '长沙民政职院', '山东中医药高专', '江苏财经职院'],
      bottom: 0,
      textStyle: { color: muted, fontSize: 11 }
    },
    radar: {
      indicator: [
        { name: '学校名气', max: 5 },
        { name: '专业实力', max: 5 },
        { name: '就业质量', max: 5 },
        { name: '地理位置', max: 5 },
        { name: '硬件条件', max: 5 },
        { name: '适合女生', max: 5 }
      ],
      shape: 'circle',
      splitNumber: 5,
      axisName: { color: ink, fontSize: 12 },
      splitLine: { lineStyle: { color: rule } },
      splitArea: { show: true, areaStyle: { color: ['rgba(46,134,193,0.02)', 'rgba(46,134,193,0.06)'] } }
    },
    series: [{
      type: 'radar',
      data: [
        {
          value: [5, 4.5, 4.5, 4.5, 4.5, 4],
          name: '天津职业大学',
          lineStyle: { color: accent },
          itemStyle: { color: accent },
          areaStyle: { color: accent + '22' }
        },
        {
          value: [4.5, 5, 5, 4.5, 4.5, 5],
          name: '山东医专',
          lineStyle: { color: accent2 },
          itemStyle: { color: accent2 },
          areaStyle: { color: accent2 + '22' }
        },
        {
          value: [5, 4.5, 4.5, 4.5, 4.5, 4],
          name: '山东商职',
          lineStyle: { color: green },
          itemStyle: { color: green },
          areaStyle: { color: green + '22' }
        },
        {
          value: [4.5, 4.5, 4.5, 4, 4, 4],
          name: '长沙民政职院',
          lineStyle: { color: orange },
          itemStyle: { color: orange },
          areaStyle: { color: orange + '22' }
        },
        {
          value: [4.5, 4.5, 4.5, 4, 4, 5],
          name: '山东中医药高专',
          lineStyle: { color: purple },
          itemStyle: { color: purple },
          areaStyle: { color: purple + '22' }
        },
        {
          value: [4, 4, 4, 4, 4, 4],
          name: '江苏财经职院',
          lineStyle: { color: muted },
          itemStyle: { color: muted },
          areaStyle: { color: muted + '22' }
        }
      ]
    }],
    tooltip: { appendToBody: true }
  });
  window.addEventListener('resize', function() { chartRadar.resize(); });

  // --- Chart 2: Bar - 地域分布与录取分数 ---
  var chartBar = echarts.init(document.getElementById('chart-bar'), null, { renderer: 'svg' });
  chartBar.setOption({
    legend: {
      data: ['2025最低录取分', '推荐院校数'],
      bottom: 0,
      textStyle: { color: muted, fontSize: 12 }
    },
    grid: { left: 60, right: 60, top: 30, bottom: 50 },
    xAxis: {
      type: 'category',
      data: ['山东', '江苏', '天津', '上海', '湖南', '河南', '江西', '湖北', '安徽', '河北', '重庆', '四川'],
      axisLabel: { color: ink, fontSize: 11 },
      axisLine: { lineStyle: { color: rule } }
    },
    yAxis: [
      {
        type: 'value',
        name: '录取分数',
        min: 370,
        max: 470,
        axisLabel: { color: ink, fontSize: 11 },
        splitLine: { lineStyle: { color: rule } }
      },
      {
        type: 'value',
        name: '院校数',
        min: 0,
        max: 8,
        axisLabel: { color: ink, fontSize: 11 },
        splitLine: { show: false }
      }
    ],
    series: [
      {
        name: '2025最低录取分',
        type: 'bar',
        data: [280, 430, 378, 428, 458, 429, 437, 430, 437, 429, 431, 427],
        itemStyle: { color: accent2, borderRadius: [4, 4, 0, 0] },
        barWidth: '35%'
      },
      {
        name: '推荐院校数',
        type: 'bar',
        yAxisIndex: 1,
        data: [5, 6, 2, 3, 1, 2, 1, 1, 1, 1, 1, 1],
        itemStyle: { color: accent, borderRadius: [4, 4, 0, 0] },
        barWidth: '35%'
      }
    ],
    tooltip: { appendToBody: true }
  });
  window.addEventListener('resize', function() { chartBar.resize(); });

  // --- Chart 3: Pie - 专业类别就业前景 ---
  var chartPie = echarts.init(document.getElementById('chart-pie'), null, { renderer: 'svg' });
  chartPie.setOption({
    legend: {
      orient: 'vertical',
      right: 20,
      top: 'center',
      textStyle: { color: ink, fontSize: 12 }
    },
    series: [{
      type: 'pie',
      radius: ['40%', '70%'],
      center: ['40%', '50%'],
      avoidLabelOverlap: true,
      itemStyle: { borderRadius: 8, borderColor: '#fff', borderWidth: 2 },
      label: { show: true, formatter: '{b}\n{d}%', fontSize: 12, color: ink },
      labelLine: { lineStyle: { color: muted } },
      data: [
        { value: 30, name: '医学护理类', itemStyle: { color: accent } },
        { value: 25, name: '师范教育类', itemStyle: { color: accent2 } },
        { value: 25, name: '财经商管类', itemStyle: { color: green } },
        { value: 12, name: '文旅管理类', itemStyle: { color: orange } },
        { value: 8, name: '社会工作类', itemStyle: { color: purple } }
      ]
    }],
    title: {
      text: '推荐专业类别分布',
      left: 'center',
      top: 0,
      textStyle: { color: ink, fontSize: 14, fontWeight: 600 }
    },
    tooltip: { appendToBody: true }
  });
  window.addEventListener('resize', function() { chartPie.resize(); });
})();
