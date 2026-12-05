import {
  Chart,
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend, Filler);

const PALETTE = ['#E45D68', '#397DB8', '#42C8E8', '#2F9E74', '#C98A1A'];

export function createLineChart(canvas, config = {}) {
  const {
    yLabel = '',
    xLabel = '',
    datasets = [],
    xType = 'linear',
    beginAtZero = true,
  } = config;

  const chart = new Chart(canvas.getContext('2d'), {
    type: 'line',
    data: { datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 220 },
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          display: datasets.length > 1,
          labels: { color: '#17324A', font: { family: 'Tajawal, Segoe UI, sans-serif', size: 12 } },
        },
        tooltip: {
          backgroundColor: '#0F2537',
          titleFont: { family: 'Segoe UI, sans-serif' },
          bodyFont: { family: 'Segoe UI, sans-serif' },
        },
      },
      scales: {
        x: {
          type: xType,
          title: { display: Boolean(xLabel), text: xLabel, color: '#60798D' },
          ticks: { color: '#60798D', maxTicksLimit: 10 },
          grid: { color: 'rgba(70,120,155,0.1)' },
        },
        y: {
          beginAtZero,
          title: { display: Boolean(yLabel), text: yLabel, color: '#60798D' },
          ticks: { color: '#60798D' },
          grid: { color: 'rgba(70,120,155,0.1)' },
        },
      },
    },
  });

  return {
    chart,
    update(updateDatasets) {
      chart.data.datasets = updateDatasets;
      chart.update();
    },
    destroy() {
      chart.destroy();
    },
  };
}

export function colorAt(index) {
  return PALETTE[index % PALETTE.length];
}
