import { Chart, registerables } from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { BENCHMARKS, MODELS, TIMELINE_DATA } from './data.js';

Chart.register(...registerables, ChartDataLabels);

// === State ===
let currentBenchmark = 'mmlu';
let currentCategory = 'all';
let currentView = 'chart';
let barChart = null;
let radarChart = null;
let timelineChart = null;

// === Init ===
document.addEventListener('DOMContentLoaded', () => {
  initControls();
  initStats();
  renderBarChart();
  renderRadarChart();
  renderTimelineChart();
  renderModelCards();
  updateLastUpdate();
  
  // Simulate live updates
  setInterval(updateLastUpdate, 60000);
});

// === Controls ===
function initControls() {
  const benchmarkSelect = document.getElementById('benchmarkSelect');
  BENCHMARKS.forEach(b => {
    const opt = document.createElement('option');
    opt.value = b.id;
    opt.textContent = `${b.name} — ${b.description}`;
    benchmarkSelect.appendChild(opt);
  });

  benchmarkSelect.addEventListener('change', (e) => {
    currentBenchmark = e.target.value;
    renderBarChart();
    renderTable();
  });

  document.getElementById('categorySelect').addEventListener('change', (e) => {
    currentCategory = e.target.value;
    renderBarChart();
    renderTable();
  });

  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentView = btn.dataset.view;
      
      const chartView = document.getElementById('chartView');
      const tableView = document.getElementById('tableView');
      
      if (currentView === 'chart') {
        chartView.classList.remove('hidden');
        tableView.classList.add('hidden');
      } else {
        chartView.classList.add('hidden');
        tableView.classList.remove('hidden');
        renderTable();
      }
    });
  });
}

// === Stats ===
function initStats() {
  document.getElementById('totalModels').textContent = MODELS.length;
  document.getElementById('totalBenchmarks').textContent = BENCHMARKS.length;
  
  // Find top model (average across all benchmarks)
  const avgScores = MODELS.map(m => {
    const scores = Object.values(m.scores);
    return { name: m.name, avg: scores.reduce((a, b) => a + b, 0) / scores.length };
  }).sort((a, b) => b.avg - a.avg);
  
  document.getElementById('topModel').textContent = avgScores[0].name;
  
  // MiMo rank
  const mimoIdx = avgScores.findIndex(m => m.name.includes('MiMo'));
  document.getElementById('mimoRank').textContent = `#${mimoIdx + 1}`;
}

// === Bar Chart ===
function renderBarChart() {
  const filtered = getFilteredModels();
  const sorted = [...filtered].sort((a, b) => b.scores[currentBenchmark] - a.scores[currentBenchmark]);
  
  const ctx = document.getElementById('benchmarkChart').getContext('2d');
  
  if (barChart) barChart.destroy();
  
  barChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: sorted.map(m => m.name),
      datasets: [{
        data: sorted.map(m => m.scores[currentBenchmark]),
        backgroundColor: sorted.map(m => m.color + '33'),
        borderColor: sorted.map(m => m.color),
        borderWidth: 2,
        borderRadius: 6,
        barPercentage: 0.7,
      }],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        datalabels: {
          anchor: 'end',
          align: 'end',
          color: '#f0f0f5',
          font: { family: 'JetBrains Mono', weight: '600', size: 12 },
          formatter: (v) => v.toFixed(1),
        },
      },
      scales: {
        x: {
          min: 60,
          max: 100,
          grid: { color: '#2a2a3e' },
          ticks: { color: '#6a6a80', font: { family: 'JetBrains Mono', size: 11 } },
        },
        y: {
          grid: { display: false },
          ticks: { color: '#a0a0b5', font: { family: 'Inter', weight: '500', size: 12 } },
        },
      },
    },
  });
}

// === Table ===
function renderTable() {
  const filtered = getFilteredModels();
  const sorted = [...filtered].sort((a, b) => b.scores[currentBenchmark] - a.scores[currentBenchmark]);
  const tbody = document.getElementById('tableBody');
  const maxScore = Math.max(...sorted.map(m => m.scores[currentBenchmark]));
  
  tbody.innerHTML = sorted.map((m, i) => `
    <tr>
      <td><strong>#${i + 1}</strong></td>
      <td>
        <span class="model-name">
          <span class="model-dot" style="background:${m.color}"></span>
          ${m.name}
        </span>
      </td>
      <td>${m.provider}</td>
      <td>
        <div class="score-bar">
          <span class="score-value">${m.scores[currentBenchmark].toFixed(1)}</span>
          <div class="score-bar-track">
            <div class="score-bar-fill" style="width:${(m.scores[currentBenchmark] / maxScore) * 100}%;background:${m.color}"></div>
          </div>
        </div>
      </td>
      <td><span class="category-badge ${m.category}">${m.category === 'open' ? 'Open' : 'Closed'}</span></td>
      <td class="trend-${m.trend}">${m.trend === 'up' ? '↑' : m.trend === 'down' ? '↓' : '→'}</td>
    </tr>
  `).join('');
}

// === Radar Chart ===
function renderRadarChart() {
  const featured = MODELS.filter(m => m.featured);
  const ctx = document.getElementById('radarChart').getContext('2d');
  
  radarChart = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: BENCHMARKS.map(b => b.name),
      datasets: featured.map(m => ({
        label: m.name,
        data: BENCHMARKS.map(b => m.scores[b.id]),
        borderColor: m.color,
        backgroundColor: m.color + '15',
        borderWidth: 2,
        pointBackgroundColor: m.color,
        pointRadius: 3,
        pointHoverRadius: 5,
      })),
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        datalabels: { display: false },
      },
      scales: {
        r: {
          min: 60,
          max: 100,
          ticks: {
            stepSize: 10,
            color: '#6a6a80',
            backdropColor: 'transparent',
            font: { size: 10 },
          },
          grid: { color: '#2a2a3e' },
          angleLines: { color: '#2a2a3e' },
          pointLabels: {
            color: '#a0a0b5',
            font: { size: 11, family: 'Inter' },
          },
        },
      },
    },
  });

  // Legend
  const legend = document.getElementById('modelLegend');
  legend.innerHTML = featured.map(m => `
    <div class="legend-item">
      <span class="legend-dot" style="background:${m.color}"></span>
      <span>${m.name}</span>
    </div>
  `).join('');
}

// === Timeline Chart ===
function renderTimelineChart() {
  const ctx = document.getElementById('timelineChart').getContext('2d');
  
  timelineChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: TIMELINE_DATA.labels,
      datasets: TIMELINE_DATA.datasets.map(d => ({
        label: d.label,
        data: d.data,
        borderColor: d.color,
        backgroundColor: d.color + '20',
        borderWidth: 2.5,
        pointBackgroundColor: d.color,
        pointRadius: 4,
        pointHoverRadius: 6,
        tension: 0.3,
        spanGaps: false,
      })),
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: {
            color: '#a0a0b5',
            font: { size: 11, family: 'Inter' },
            usePointStyle: true,
            pointStyle: 'circle',
            padding: 20,
          },
        },
        datalabels: { display: false },
      },
      scales: {
        x: {
          grid: { color: '#2a2a3e' },
          ticks: { color: '#6a6a80', font: { size: 11 } },
        },
        y: {
          min: 75,
          max: 95,
          grid: { color: '#2a2a3e' },
          ticks: { color: '#6a6a80', font: { family: 'JetBrains Mono', size: 11 } },
        },
      },
      interaction: {
        intersect: false,
        mode: 'index',
      },
    },
  });
}

// === Model Cards ===
function renderModelCards() {
  const featured = MODELS.filter(m => m.featured);
  const container = document.getElementById('modelCards');
  
  container.innerHTML = featured.map(m => {
    const scores = Object.values(m.scores);
    const avg = (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1);
    const best = Math.max(...scores).toFixed(1);
    const bestBenchmark = BENCHMARKS[scores.indexOf(Math.max(...scores))].name;
    
    return `
      <div class="model-card" style="--card-color: ${m.color}">
        <style>.model-card[style*="${m.color}"]::before { background: ${m.color}; }</style>
        <div class="model-card-header">
          <div>
            <div class="model-card-name" style="color:${m.color}">${m.name}</div>
            <div class="model-card-provider">${m.provider} · ${m.parameters} · ${m.releaseDate}</div>
          </div>
          <span class="category-badge ${m.category}">${m.category === 'open' ? 'Open' : 'Closed'}</span>
        </div>
        <div class="model-card-stats">
          <div class="model-card-stat">
            <span class="model-card-stat-value">${avg}</span>
            <span class="model-card-stat-label">Avg Score</span>
          </div>
          <div class="model-card-stat">
            <span class="model-card-stat-value">${best}</span>
            <span class="model-card-stat-label">Best (${bestBenchmark})</span>
          </div>
          <div class="model-card-stat">
            <span class="model-card-stat-value">${m.category === 'open' ? '✓ Open' : 'Closed'}</span>
            <span class="model-card-stat-label">Source</span>
          </div>
          <div class="model-card-stat">
            <span class="model-card-stat-value trend-${m.trend}">${m.trend === 'up' ? '↑ Rising' : m.trend === 'down' ? '↓ Falling' : '→ Stable'}</span>
            <span class="model-card-stat-label">Trend</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// === Helpers ===
function getFilteredModels() {
  if (currentCategory === 'all') return MODELS;
  return MODELS.filter(m => m.category === currentCategory);
}

function updateLastUpdate() {
  const now = new Date();
  document.getElementById('lastUpdate').textContent = 
    `Updated ${now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;
}
