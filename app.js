/* =============================================
   CRM Inmobiliaria — Application Logic
   ============================================= */

'use strict';

// ═══════════════════════════════════════════════
// 1. DATA STORE (localStorage persistence)
// ═══════════════════════════════════════════════

const DB_KEY = 'crm_inmobiliaria_data';

const INITIAL_DATA = {
  propiedades: [
    { id: 'P001', direccion: 'Calle Mayor 45, 3º Izq', tipo: 'Piso', zona: 'Centro', precio: 285000, agente: 'A001', estado: 'En visitas', fechaEstado: daysAgo(20), notas: 'Buenas vistas al parque, reformado en 2022.' },
    { id: 'P002', direccion: 'Avda. Constitución 12, 1º', tipo: 'Piso', zona: 'Norte', precio: 195000, agente: 'A002', estado: 'Captado', fechaEstado: daysAgo(5), notas: 'Necesita renovación parcial de baños.' },
    { id: 'P003', direccion: 'Paseo del Prado 3, Ático', tipo: 'Ático', zona: 'Centro', precio: 480000, agente: 'A001', estado: 'Con oferta', fechaEstado: daysAgo(8), notas: 'Terraza de 40m², muy demandado.' },
    { id: 'P004', direccion: 'Calle Serrano 88, 5º B', tipo: 'Piso', zona: 'Este', precio: 340000, agente: 'A003', estado: 'En visitas', fechaEstado: daysAgo(18), notas: 'Tres dormitorios, garaje incluido.' },
    { id: 'P005', direccion: 'C/ Fuencarral 22, BJ', tipo: 'Local comercial', zona: 'Centro', precio: 210000, agente: 'A002', estado: 'Captado', fechaEstado: daysAgo(3), notas: '120m², zona de alto tráfico.' },
    { id: 'P006', direccion: 'Calle Toledo 55, 2º', tipo: 'Piso', zona: 'Sur', precio: 165000, agente: 'A004', estado: 'Con oferta', fechaEstado: daysAgo(12), notas: 'Oferta de 155.000€ pendiente de aceptación.' },
    { id: 'P007', direccion: 'Camino Real 8, Chalet', tipo: 'Chalet', zona: 'Extrarradio', precio: 620000, agente: 'A001', estado: 'Captado', fechaEstado: daysAgo(2), notas: 'Parcela de 800m², piscina.' },
    { id: 'P008', direccion: 'Gran Vía 10, 7º Dcha', tipo: 'Piso', zona: 'Centro', precio: 395000, agente: 'A003', estado: 'En visitas', fechaEstado: daysAgo(4), notas: 'Vistas a Gran Vía, totalmente exterior.' },
    { id: 'P009', direccion: 'C/ Alcalá 200, 4º', tipo: 'Piso', zona: 'Este', precio: 245000, agente: 'A002', estado: 'Vendido', fechaEstado: daysAgo(7), notas: '', precioFinal: 238000, gastos: { perito: 500, gestoria: 1200, notaria: 1800, otros: 0 }, notario: 'Notaría López & Cía', fechaFirma: daysAgo(7) },
    { id: 'P010', direccion: 'Calle Velázquez 14, 1º', tipo: 'Piso', zona: 'Norte', precio: 320000, agente: 'A004', estado: 'Con oferta', fechaEstado: daysAgo(6), notas: 'Oferta presentada en 310.000€.' },
    { id: 'P011', direccion: 'Avda. de América 30, 8º', tipo: 'Piso', zona: 'Este', precio: 275000, agente: 'A001', estado: 'En visitas', fechaEstado: daysAgo(16), notas: 'Sin visitas desde la captación. Agente a revisar.' },
    { id: 'P012', direccion: 'Paseo Castellana 180, Ático', tipo: 'Ático', zona: 'Norte', precio: 890000, agente: 'A003', estado: 'Captado', fechaEstado: daysAgo(1), notas: 'Obra nueva entrega inmediata.' },
  ],

  agentes: [
    { id: 'A001', nombre: 'Carlos Martínez', email: 'c.martinez@blancaflor.es', telefono: '612 345 678', color: '#22c55e', iniciales: 'CM', ventas: 3, captaciones: 5, visitas: 12, ofertas: 4, cierres: 3, ultimaActividad: daysAgo(1) },
    { id: 'A002', nombre: 'Sofía Ruiz', email: 's.ruiz@blancaflor.es', telefono: '698 765 432', color: '#8b5cf6', iniciales: 'SR', ventas: 2, captaciones: 3, visitas: 8, ofertas: 3, cierres: 2, ultimaActividad: daysAgo(3) },
    { id: 'A003', nombre: 'Miguel Torres', email: 'm.torres@blancaflor.es', telefono: '666 111 222', color: '#3b82f6', iniciales: 'MT', ventas: 1, captaciones: 4, visitas: 14, ofertas: 2, cierres: 1, ultimaActividad: daysAgo(2) },
    { id: 'A004', nombre: 'Laura Sánchez', email: 'l.sanchez@blancaflor.es', telefono: '655 987 654', color: '#f59e0b', iniciales: 'LS', ventas: 0, captaciones: 2, visitas: 3, ofertas: 1, cierres: 0, ultimaActividad: daysAgo(18) },
  ],

  visitas: [
    { id: 'V001', propiedadId: 'P001', agenteId: 'A001', cliente: 'Ana González', fecha: daysAgo(2), resultado: 'Interesado', notas: 'Muy interesada, pide segunda visita con su marido.' },
    { id: 'V002', propiedadId: 'P003', agenteId: 'A001', cliente: 'Roberto Jiménez', fecha: daysAgo(5), resultado: 'Segunda visita', notas: 'Ya ha visto el piso dos veces. Pendiente de oferta.' },
    { id: 'V003', propiedadId: 'P004', agenteId: 'A003', cliente: 'Marta López', fecha: daysAgo(3), resultado: 'Sin interés', notas: 'El precio es demasiado alto para su presupuesto.' },
    { id: 'V004', propiedadId: 'P008', agenteId: 'A003', cliente: 'Francisco Molina', fecha: daysAgo(1), resultado: 'Interesado', notas: 'Muy interesado por la ubicación.' },
    { id: 'V005', propiedadId: 'P006', agenteId: 'A004', cliente: 'Elena Vargas', fecha: daysAgo(8), resultado: 'Segunda visita', notas: 'Ha presentado oferta verbal de 155.000€.' },
    { id: 'V006', propiedadId: 'P002', agenteId: 'A002', cliente: 'Javier Moreno', fecha: daysAgo(4), resultado: 'Interesado', notas: 'Quiere presupuesto de reforma antes de decidir.' },
    { id: 'V007', propiedadId: 'P010', agenteId: 'A004', cliente: 'Patricia Díaz', fecha: daysAgo(6), resultado: 'Segunda visita', notas: 'Oferta formal presentada 310.000€.' },
  ],

  comisiones: [
    { id: 'C001', agenteId: 'A002', propiedadId: 'P009', venta: 238000, comision: 7140, estado: 'Pendiente', fecha: daysAgo(7) },
    { id: 'C002', agenteId: 'A001', propiedadId: 'P003', venta: 0, comision: 0, estado: 'Pendiente', fecha: null },
    { id: 'C003', agenteId: 'A001', propiedadId: 'P001', venta: 0, comision: 8550, estado: 'Pagado', fecha: daysAgo(30) },
    { id: 'C004', agenteId: 'A002', propiedadId: 'P005', venta: 0, comision: 5250, estado: 'Pagado', fecha: daysAgo(45) },
  ],

  finanzas: {
    mensual: [
      { mes: 'Ene', ingresos: 98000, gastos: 78000 },
      { mes: 'Feb', ingresos: 115000, gastos: 88000 },
      { mes: 'Mar', ingresos: 132000, gastos: 99000 },
      { mes: 'Abr', ingresos: 125000, gastos: 96000 },
      { mes: 'May', ingresos: 138000, gastos: 108000 },
      { mes: 'Jun', ingresos: 142500, gastos: 112300 },
    ],
    gastos: [
      { concepto: 'Perito — C/ Alcalá 200', importe: 500, estado: 'Pagado' },
      { concepto: 'Notaría López & Cía — C/ Alcalá 200', importe: 1800, estado: 'Pagado' },
      { concepto: 'Gestoría — C/ Alcalá 200', importe: 1200, estado: 'Pagado' },
      { concepto: 'Tasación repetida — Calle Toledo 55', importe: 950, estado: 'Pendiente' },
      { concepto: 'Reforma parcial — Avda. Constitución', importe: 4200, estado: 'Pendiente' },
    ]
  },

  reportes: [
    { mes: 'Abril 2025', ventas: 4, margen: '18.7%', archivo: true },
    { mes: 'Mayo 2025', ventas: 4, margen: '19.3%', archivo: true },
    { mes: 'Junio 2025', ventas: 5, margen: '21.2%', archivo: false },
  ],

  firmasPendientes: 2,
};

// ── Helper: days ago ──
function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().split('T')[0];
}

// ── Load / Save data ──
function loadData() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return JSON.parse(JSON.stringify(INITIAL_DATA)); // deep clone
}

function saveData() {
  localStorage.setItem(DB_KEY, JSON.stringify(appData));
}

let appData = loadData();

// ── Seed data if not present ──
if (!appData.propiedades || appData.propiedades.length === 0) {
  appData = JSON.parse(JSON.stringify(INITIAL_DATA));
  saveData();
}

// ═══════════════════════════════════════════════
// 2. NAVIGATION
// ═══════════════════════════════════════════════

let currentModule = 'dashboard';
let stalledFilterActive = false;

function navigate(module) {
  // Hide all modules
  document.querySelectorAll('.module').forEach(m => m.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  // Show target module
  document.getElementById(`module-${module}`).classList.add('active');
  document.getElementById(`nav-${module}`)?.classList.add('active');

  currentModule = module;

  // Update header button
  const btnMap = {
    dashboard: { text: '+ Nueva propiedad', fn: "openModal('modal-nueva-propiedad')" },
    propiedades: { text: '+ Nueva propiedad', fn: "openModal('modal-nueva-propiedad')" },
    visitas: { text: '+ Registrar visita', fn: "openModal('modal-nueva-visita')" },
    agentes: { text: '+ Nuevo agente', fn: "showToast('Módulo en desarrollo', 'warning')" },
    finanzas: { text: '+ Registrar pago', fn: "openModal('modal-pagar-comision')" },
    reportes: { text: '📄 Exportar PDF', fn: "exportPDF()" },
  };
  const btn = document.getElementById('btn-nueva-accion');
  if (btnMap[module]) {
    btn.textContent = btnMap[module].text;
    btn.setAttribute('onclick', btnMap[module].fn);
  }

  // Render module
  renderModule(module);
}

function renderModule(module) {
  switch (module) {
    case 'dashboard': renderDashboard(); break;
    case 'propiedades': renderPropertiesTable(); break;
    case 'visitas': renderVisitsTable(); populateVisitSelects(); break;
    case 'agentes': renderAgentes(); break;
    case 'finanzas': renderFinanzas(); break;
    case 'reportes': renderReportes(); break;
  }
}

// ═══════════════════════════════════════════════
// 3. UTILITIES
// ═══════════════════════════════════════════════

function fmt(num) {
  if (num >= 1000000) return '€' + (num / 1000000).toFixed(2) + 'M';
  if (num >= 1000) return '€' + (num / 1000).toFixed(0) + 'K';
  return '€' + num.toLocaleString('es-ES');
}

function fmtFull(num) {
  return '€' + num.toLocaleString('es-ES');
}

function daysSince(dateStr) {
  if (!dateStr) return 999;
  const then = new Date(dateStr);
  const now = new Date();
  return Math.floor((now - then) / (1000 * 60 * 60 * 24));
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' });
}

function getAgentById(id) {
  return appData.agentes.find(a => a.id === id) || { nombre: 'Sin asignar', iniciales: '?', color: '#ccc' };
}

function getPropById(id) {
  return appData.propiedades.find(p => p.id === id) || { direccion: '—' };
}

function genId(prefix) {
  return prefix + Date.now().toString(36).toUpperCase();
}

function badgeClass(estado) {
  const map = {
    'Captado': 'captado',
    'En visitas': 'en-visitas',
    'Con oferta': 'con-oferta',
    'Vendido': 'vendido',
  };
  return map[estado] || '';
}

function visitBadge(resultado) {
  const map = {
    'Interesado': 'interesado',
    'Sin interés': 'sin-interes',
    'Segunda visita': 'segunda-visita',
  };
  return map[resultado] || '';
}

// ═══════════════════════════════════════════════
// 4. DASHBOARD
// ═══════════════════════════════════════════════

function renderDashboard() {
  // Date & greeting
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? 'Buenos días' : hour < 18 ? 'Buenas tardes' : 'Buenas noches';
  const dateStr = now.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  document.getElementById('dashboard-welcome').textContent = `${greeting} — ${dateStr}`;
  document.getElementById('header-date').textContent = now.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' });

  // KPI: Propiedades activas
  const activas = appData.propiedades.filter(p => p.estado !== 'Vendido').length;
  document.getElementById('kpi-activas').textContent = activas;

  // KPI: Visitas esta semana
  const sevenDaysAgo = new Date(); sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  const visitasSemana = appData.visitas.filter(v => new Date(v.fecha) >= sevenDaysAgo).length;
  document.getElementById('kpi-visitas').textContent = visitasSemana;

  // KPI: Ofertas en curso
  const ofertas = appData.propiedades.filter(p => p.estado === 'Con oferta').length;
  document.getElementById('kpi-ofertas').textContent = ofertas;

  // KPI: Firmas pendientes (urgent)
  const firmas = appData.firmasPendientes;
  document.getElementById('kpi-firmas').textContent = firmas;
  const urgentNotice = document.getElementById('urgent-notice');
  if (firmas > 0) {
    urgentNotice.style.display = 'flex';
    document.getElementById('urgent-count').textContent = firmas;
    document.getElementById('kpi-card-firmas').classList.add('urgent');
  } else {
    urgentNotice.style.display = 'none';
    document.getElementById('kpi-card-firmas').classList.remove('urgent');
    document.getElementById('kpi-firmas-delta').textContent = '✅ Al día';
    document.getElementById('kpi-firmas-delta').className = 'kpi-delta up';
  }

  // KPI: Ventas del mes
  const mesActual = new Date().getMonth();
  const ventas = appData.propiedades.filter(p => {
    if (p.estado !== 'Vendido' || !p.fechaFirma) return false;
    return new Date(p.fechaFirma).getMonth() === mesActual;
  }).length;
  document.getElementById('kpi-ventas').textContent = ventas;

  // KPI: Comisiones
  const totalComisiones = appData.comisiones.reduce((s, c) => s + (c.comision || 0), 0);
  document.getElementById('kpi-comisiones').textContent = fmt(totalComisiones);

  // Pipeline stages
  const stages = { 'Captado': [], 'En visitas': [], 'Con oferta': [], 'Vendido': [] };
  appData.propiedades.forEach(p => stages[p.estado]?.push(p));
  const totalValue = appData.propiedades.reduce((s, p) => s + p.precio, 0);

  const stageConfig = [
    { key: 'Captado', elCount: 'stage-captado-count', elVal: 'stage-captado-val', bar: 'bar-captado' },
    { key: 'En visitas', elCount: 'stage-visitas-count', elVal: 'stage-visitas-val', bar: 'bar-visitas' },
    { key: 'Con oferta', elCount: 'stage-oferta-count', elVal: 'stage-oferta-val', bar: 'bar-oferta' },
    { key: 'Vendido', elCount: 'stage-vendido-count', elVal: 'stage-vendido-val', bar: 'bar-vendido' },
  ];
  stageConfig.forEach(cfg => {
    const arr = stages[cfg.key] || [];
    const val = arr.reduce((s, p) => s + p.precio, 0);
    document.getElementById(cfg.elCount).textContent = arr.length;
    document.getElementById(cfg.elVal).textContent = fmt(val);
    const pct = totalValue > 0 ? Math.round((val / totalValue) * 100) : 0;
    document.getElementById(cfg.bar).style.width = pct + '%';
  });

  // Stalled properties (>15 days)
  const stalled = appData.propiedades.filter(p =>
    p.estado !== 'Vendido' && daysSince(p.fechaEstado) > 15
  );
  renderStalledList(stalled);

  // Recent visits
  renderDashboardVisits();

  // Agent ranking
  renderDashboardAgentRanking();

  // Charts
  renderPerformanceChart();
}

function renderStalledList(stalled) {
  const el = document.getElementById('stalled-list');
  if (!stalled.length) {
    el.innerHTML = `<div class="empty-state"><div class="empty-icon">✅</div><h3>Todo en movimiento</h3><p>No hay propiedades estancadas</p></div>`;
    return;
  }
  el.innerHTML = stalled.map(p => {
    const agent = getAgentById(p.agente);
    const days = daysSince(p.fechaEstado);
    return `
    <div style="display:flex; align-items:center; justify-content:space-between; padding:12px 20px; border-bottom:1px solid var(--border-light); cursor:pointer;" onclick="navigate('propiedades')">
      <div style="display:flex; align-items:center; gap:12px;">
        <div style="width:40px; height:40px; background:var(--red-light); border-radius:10px; display:flex; align-items:center; justify-content:center; font-size:18px; flex-shrink:0;">🏠</div>
        <div>
          <div style="font-size:13px; font-weight:600; color:var(--text-primary);">${p.direccion}</div>
          <div style="font-size:11.5px; color:var(--text-muted);">Agente: ${agent.nombre}</div>
        </div>
      </div>
      <div style="text-align:right;">
        <div class="badge ${badgeClass(p.estado)}">${p.estado}</div>
        <div style="font-size:11px; color:var(--red-dark); font-weight:600; margin-top:4px;">⚠️ ${days} días sin mover</div>
      </div>
    </div>`;
  }).join('');
}

function renderDashboardVisits() {
  const tbody = document.getElementById('dashboard-visits-tbody');
  const recent = [...appData.visitas].sort((a, b) => new Date(b.fecha) - new Date(a.fecha)).slice(0, 5);
  if (!recent.length) {
    tbody.innerHTML = `<tr><td colspan="4" style="text-align:center; color:var(--text-muted); padding:20px;">Sin visitas registradas</td></tr>`;
    return;
  }
  tbody.innerHTML = recent.map(v => {
    const prop = getPropById(v.propiedadId);
    return `
    <tr>
      <td><div style="font-size:12.5px; font-weight:600;">${prop.direccion.substring(0, 28)}…</div></td>
      <td><span style="font-size:13px;">${v.cliente}</span></td>
      <td><span style="font-size:12px; color:var(--text-muted);">${formatDate(v.fecha)}</span></td>
      <td><span class="visit-result-badge ${visitBadge(v.resultado)}">${v.resultado}</span></td>
    </tr>`;
  }).join('');
}

function renderDashboardAgentRanking() {
  const tbody = document.getElementById('dashboard-agents-tbody');
  const sorted = [...appData.agentes].sort((a, b) => b.ventas - a.ventas);
  const rankClasses = ['r1', 'r2', 'r3', 'r4'];
  const rankLabels = ['🥇', '🥈', '🥉', '4'];
  tbody.innerHTML = sorted.map((a, i) => {
    const totalComis = appData.comisiones.filter(c => c.agenteId === a.id).reduce((s, c) => s + c.comision, 0);
    return `
    <tr>
      <td><div class="rank-number ${rankClasses[i] || ''}">${rankLabels[i] || i + 1}</div></td>
      <td>
        <div style="display:flex; align-items:center; gap:8px;">
          <div style="width:28px; height:28px; background:${a.color}; border-radius:50%; display:flex; align-items:center; justify-content:center; color:white; font-size:11px; font-weight:700; flex-shrink:0;">${a.iniciales}</div>
          <span style="font-size:13px; font-weight:600;">${a.nombre.split(' ')[0]}</span>
        </div>
      </td>
      <td><span style="font-weight:700; color:var(--primary-dark);">${a.ventas}</span></td>
      <td><span style="font-size:12.5px; font-weight:600;">${fmt(totalComis)}</span></td>
    </tr>`;
  }).join('');
}

// ═══════════════════════════════════════════════
// 5. CHARTS
// ═══════════════════════════════════════════════

let chartInstances = {};

function destroyChart(id) {
  if (chartInstances[id]) { chartInstances[id].destroy(); delete chartInstances[id]; }
}

function renderPerformanceChart() {
  destroyChart('chart-performance');
  const ctx = document.getElementById('chart-performance').getContext('2d');
  const data = appData.finanzas.mensual;

  chartInstances['chart-performance'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: data.map(d => d.mes),
      datasets: [
        {
          label: 'Ingresos',
          data: data.map(d => d.ingresos),
          backgroundColor: 'rgba(34, 197, 94, 0.85)',
          borderRadius: 6,
          borderSkipped: false,
        },
        {
          label: 'Gastos',
          data: data.map(d => d.gastos),
          backgroundColor: 'rgba(239, 68, 68, 0.7)',
          borderRadius: 6,
          borderSkipped: false,
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'top', labels: { font: { family: 'Inter', size: 12 }, boxWidth: 12, color: '#64748b' } },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: €${ctx.parsed.y.toLocaleString('es-ES')}`
          }
        }
      },
      scales: {
        x: { grid: { display: false }, ticks: { font: { family: 'Inter', size: 12 }, color: '#94a3b8' } },
        y: {
          grid: { color: 'rgba(226,232,240,0.6)', drawBorder: false },
          ticks: {
            font: { family: 'Inter', size: 11 },
            color: '#94a3b8',
            callback: v => '€' + (v / 1000) + 'K'
          }
        }
      }
    }
  });
}

function renderFinanzasChart() {
  destroyChart('chart-finanzas');
  const ctx = document.getElementById('chart-finanzas').getContext('2d');
  const data = appData.finanzas.mensual;

  chartInstances['chart-finanzas'] = new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.map(d => d.mes),
      datasets: [
        {
          label: 'Ingresos',
          data: data.map(d => d.ingresos),
          borderColor: '#22c55e',
          backgroundColor: 'rgba(34,197,94,0.08)',
          borderWidth: 2.5,
          pointBackgroundColor: '#22c55e',
          pointRadius: 5,
          tension: 0.4,
          fill: true,
        },
        {
          label: 'Gastos',
          data: data.map(d => d.gastos),
          borderColor: '#ef4444',
          backgroundColor: 'rgba(239,68,68,0.05)',
          borderWidth: 2.5,
          pointBackgroundColor: '#ef4444',
          pointRadius: 5,
          tension: 0.4,
          fill: true,
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'top', labels: { font: { family: 'Inter', size: 12 }, boxWidth: 10, color: '#64748b' } },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: €${ctx.parsed.y.toLocaleString('es-ES')}`
          }
        }
      },
      scales: {
        x: { grid: { display: false }, ticks: { font: { family: 'Inter', size: 12 }, color: '#94a3b8' } },
        y: {
          grid: { color: 'rgba(226,232,240,0.6)' },
          ticks: {
            font: { family: 'Inter', size: 11 }, color: '#94a3b8',
            callback: v => '€' + (v / 1000) + 'K'
          }
        }
      }
    }
  });
}

function renderTendenciaChart() {
  destroyChart('chart-tendencia');
  const ctx = document.getElementById('chart-tendencia').getContext('2d');
  const data = appData.finanzas.mensual;

  chartInstances['chart-tendencia'] = new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.map(d => d.mes),
      datasets: [
        {
          label: 'Ventas (unidades)',
          data: [2, 3, 4, 4, 4, 5],
          borderColor: '#22c55e',
          backgroundColor: 'rgba(34,197,94,0.08)',
          borderWidth: 2.5,
          pointBackgroundColor: '#22c55e',
          pointRadius: 5,
          tension: 0.4,
          yAxisID: 'y',
        },
        {
          label: 'Margen %',
          data: [16.3, 23.5, 25.0, 23.2, 21.7, 21.2],
          borderColor: '#3b82f6',
          backgroundColor: 'rgba(59,130,246,0.05)',
          borderWidth: 2.5,
          pointBackgroundColor: '#3b82f6',
          pointRadius: 5,
          tension: 0.4,
          yAxisID: 'y1',
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { position: 'top', labels: { font: { family: 'Inter', size: 12 }, boxWidth: 10, color: '#64748b' } },
      },
      scales: {
        x: { grid: { display: false }, ticks: { font: { family: 'Inter', size: 12 }, color: '#94a3b8' } },
        y: { type: 'linear', display: true, position: 'left', grid: { color: 'rgba(226,232,240,0.6)' }, ticks: { font: { family: 'Inter', size: 11 }, color: '#94a3b8' } },
        y1: { type: 'linear', display: true, position: 'right', grid: { drawOnChartArea: false }, ticks: { font: { family: 'Inter', size: 11 }, color: '#94a3b8', callback: v => v + '%' } },
      }
    }
  });
}

function renderRadarChart(canvasId, agente) {
  destroyChart(canvasId);
  const ctx = document.getElementById(canvasId)?.getContext('2d');
  if (!ctx) return;

  const maxVal = Math.max(...appData.agentes.flatMap(a => [a.captaciones, a.visitas, a.ofertas, a.cierres])) || 1;

  chartInstances[canvasId] = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['Captaciones', 'Visitas', 'Ofertas', 'Cierres'],
      datasets: [{
        label: agente.nombre.split(' ')[0],
        data: [agente.captaciones, agente.visitas, agente.ofertas, agente.cierres],
        borderColor: agente.color,
        backgroundColor: agente.color + '22',
        borderWidth: 2,
        pointBackgroundColor: agente.color,
        pointRadius: 4,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: { legend: { display: false } },
      scales: {
        r: {
          min: 0,
          max: Math.max(maxVal, 5),
          ticks: { stepSize: Math.ceil(maxVal / 4), font: { size: 9 }, color: '#94a3b8', backdropColor: 'transparent' },
          pointLabels: { font: { size: 11, family: 'Inter' }, color: '#64748b' },
          grid: { color: 'rgba(226,232,240,0.7)' },
          angleLines: { color: 'rgba(226,232,240,0.7)' },
        }
      }
    }
  });
}

// ═══════════════════════════════════════════════
// 6. PROPERTIES MODULE
// ═══════════════════════════════════════════════

function renderPropertiesTable() {
  const searchVal = (document.getElementById('prop-search')?.value || '').toLowerCase();
  const estadoFilter = document.getElementById('prop-filter-estado')?.value || '';
  const agenteFilter = document.getElementById('prop-filter-agente')?.value || '';
  const zonaFilter = document.getElementById('prop-filter-zona')?.value || '';

  // Populate filter dropdowns
  populatePropFilters();

  let props = appData.propiedades.filter(p => {
    const matchSearch = !searchVal || p.direccion.toLowerCase().includes(searchVal) || p.zona.toLowerCase().includes(searchVal);
    const matchEstado = !estadoFilter || p.estado === estadoFilter;
    const matchAgente = !agenteFilter || p.agente === agenteFilter;
    const matchZona = !zonaFilter || p.zona === zonaFilter;
    const matchStalled = !stalledFilterActive || (daysSince(p.fechaEstado) > 15 && p.estado !== 'Vendido');
    return matchSearch && matchEstado && matchAgente && matchZona && matchStalled;
  });

  const tbody = document.getElementById('props-tbody');

  if (!props.length) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:40px; color:var(--text-muted);">No se encontraron propiedades con los filtros aplicados</td></tr>`;
    return;
  }

  tbody.innerHTML = props.map(p => {
    const agent = getAgentById(p.agente);
    const days = daysSince(p.fechaEstado);
    const isStalled = days > 15 && p.estado !== 'Vendido';

    return `
    <tr class="${isStalled ? 'stalled' : ''}">
      <td>
        <div class="property-row">
          <div class="property-thumb">🏠</div>
          <div class="property-info">
            <strong>${p.direccion}</strong>
            <span>${p.tipo}</span>
          </div>
        </div>
      </td>
      <td>
        <span class="badge ${badgeClass(p.estado)}">${p.estado}</span>
        ${isStalled ? '<div class="stalled-warning" style="margin-top:4px;">⚠️ Estancada</div>' : ''}
      </td>
      <td>
        <div style="display:flex; align-items:center; gap:6px;">
          <div style="width:26px; height:26px; background:${agent.color}; border-radius:50%; display:flex; align-items:center; justify-content:center; color:white; font-size:10px; font-weight:700;">${agent.iniciales}</div>
          <span style="font-size:13px;">${agent.nombre}</span>
        </div>
      </td>
      <td><span style="font-weight:700;">${fmtFull(p.precio)}</span></td>
      <td>
        <span style="font-size:13px; color:${days > 15 ? 'var(--red-dark)' : days > 7 ? 'var(--amber-dark)' : 'var(--text-secondary)'}; font-weight:${days > 15 ? '700' : '500'};">
          ${days} días
        </span>
      </td>
      <td><span style="font-size:12.5px; color:var(--text-secondary);">${p.zona}</span></td>
      <td>
        <div style="display:flex; gap:4px; flex-wrap:wrap;">
          <button class="action-btn view" onclick="openEstadoModal('${p.id}')">✏️ Estado</button>
          ${p.estado !== 'Vendido' ? `<button class="action-btn success" onclick="openCerrarVentaModal('${p.id}')">🤝 Vender</button>` : ''}
        </div>
      </td>
    </tr>`;
  }).join('');
}

function populatePropFilters() {
  // Always repopulate to reflect current data
  const agenteSelect = document.getElementById('prop-filter-agente');
  if (agenteSelect) {
    const curVal = agenteSelect.value;
    agenteSelect.innerHTML = '<option value="">Todos los agentes</option>';
    appData.agentes.forEach(a => {
      const opt = document.createElement('option');
      opt.value = a.id;
      opt.textContent = a.nombre;
      agenteSelect.appendChild(opt);
    });
    agenteSelect.value = curVal; // restore previous selection
  }
  const zonaSelect = document.getElementById('prop-filter-zona');
  if (zonaSelect) {
    const curVal = zonaSelect.value;
    zonaSelect.innerHTML = '<option value="">Todas las zonas</option>';
    const zonas = [...new Set(appData.propiedades.map(p => p.zona))].sort();
    zonas.forEach(z => {
      const opt = document.createElement('option');
      opt.value = z;
      opt.textContent = z;
      zonaSelect.appendChild(opt);
    });
    zonaSelect.value = curVal;
  }
  // Update nav badge
  const activeCount = appData.propiedades.filter(p => p.estado !== 'Vendido').length;
  const badge = document.getElementById('badge-propiedades');
  if (badge) badge.textContent = activeCount;
}

// ── Pill-button stage filter ──
function setPillaEtapa(estado) {
  // Update pill styles
  const pillMap = { '': 'pill-todos', 'Captado': 'pill-captado', 'En visitas': 'pill-visitas', 'Con oferta': 'pill-oferta', 'Vendido': 'pill-vendido' };
  Object.values(pillMap).forEach(id => {
    const btn = document.getElementById(id);
    if (btn) btn.classList.remove('active');
  });
  const activePill = document.getElementById(pillMap[estado]);
  if (activePill) activePill.classList.add('active');

  // Sync with the dropdown filter
  const sel = document.getElementById('prop-filter-estado');
  if (sel) sel.value = estado;

  // Also clear stalled filter when switching stage
  stalledFilterActive = false;
  const stalledBtn = document.getElementById('btn-filter-stalled');
  if (stalledBtn) stalledBtn.classList.remove('active');

  renderPropertiesTable();
}

function toggleStalledFilter() {
  stalledFilterActive = !stalledFilterActive;
  const btn = document.getElementById('btn-filter-stalled');
  btn.classList.toggle('active', stalledFilterActive);
  renderPropertiesTable();
}

// ═══════════════════════════════════════════════
// 7. VISITS MODULE
// ═══════════════════════════════════════════════

function renderVisitsTable() {
  const searchVal = (document.getElementById('visit-search')?.value || '').toLowerCase();
  const resultadoFilter = document.getElementById('visit-filter-resultado')?.value || '';
  const agenteFilter = document.getElementById('visit-filter-agente')?.value || '';

  let visits = appData.visitas.filter(v => {
    const prop = getPropById(v.propiedadId);
    const matchSearch = !searchVal || v.cliente.toLowerCase().includes(searchVal) || prop.direccion.toLowerCase().includes(searchVal);
    const matchResult = !resultadoFilter || v.resultado === resultadoFilter;
    const matchAgente = !agenteFilter || v.agenteId === agenteFilter;
    return matchSearch && matchResult && matchAgente;
  }).sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

  const tbody = document.getElementById('visits-tbody');

  if (!visits.length) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:40px; color:var(--text-muted);">No se encontraron visitas</td></tr>`;
    return;
  }

  tbody.innerHTML = visits.map(v => {
    const prop = getPropById(v.propiedadId);
    const agent = getAgentById(v.agenteId);
    return `
    <tr>
      <td>
        <div style="font-size:13px; font-weight:600;">${prop.direccion}</div>
        <div style="font-size:11.5px; color:var(--text-muted);">${prop.tipo} · ${prop.zona}</div>
      </td>
      <td><span style="font-weight:500;">${v.cliente}</span></td>
      <td>
        <div style="display:flex; align-items:center; gap:6px;">
          <div style="width:24px; height:24px; background:${agent.color}; border-radius:50%; display:flex; align-items:center; justify-content:center; color:white; font-size:9px; font-weight:700;">${agent.iniciales}</div>
          <span style="font-size:13px;">${agent.nombre}</span>
        </div>
      </td>
      <td><span style="font-size:12.5px; color:var(--text-secondary);">${formatDate(v.fecha)}</span></td>
      <td><span class="visit-result-badge ${visitBadge(v.resultado)}">${v.resultado}</span></td>
      <td><span style="font-size:12px; color:var(--text-muted);">${v.notas || '—'}</span></td>
    </tr>`;
  }).join('');
}

function populateVisitSelects() {
  // Fill agent selects in filter
  const visitAgente = document.getElementById('visit-filter-agente');
  if (visitAgente && visitAgente.children.length <= 1) {
    appData.agentes.forEach(a => {
      const opt = document.createElement('option');
      opt.value = a.id;
      opt.textContent = a.nombre;
      visitAgente.appendChild(opt);
    });
  }
}

// ═══════════════════════════════════════════════
// 8. AGENTS MODULE
// ═══════════════════════════════════════════════

function renderAgentes() {
  const sorted = [...appData.agentes].sort((a, b) => b.ventas - a.ventas);

  // Detect low-activity agent (>14 days no activity)
  const lowActivity = appData.agentes.find(a => daysSince(a.ultimaActividad) > 14);
  const notice = document.getElementById('agent-notice');
  if (lowActivity) {
    notice.style.display = 'flex';
    document.getElementById('agent-notice-text').textContent = lowActivity.nombre;
  } else {
    notice.style.display = 'none';
  }

  // Agent Cards
  const grid = document.getElementById('agents-grid');
  grid.innerHTML = sorted.map((a, i) => {
    const days = daysSince(a.ultimaActividad);
    const rankLabel = ['🥇', '🥈', '🥉', '4º'][i] || (i + 1) + 'º';
    return `
    <div class="agent-card">
      <div class="agent-header">
        <div class="agent-avatar" style="background:${a.color};">${a.iniciales}</div>
        <div class="agent-meta">
          <strong>${a.nombre}</strong>
          <span>${a.email}</span>
        </div>
        <div class="agent-rank ${i === 0 ? 'gold' : i === 1 ? 'silver' : ''}">${rankLabel}</div>
      </div>
      <div class="agent-stats">
        <div class="agent-stat">
          <span class="agent-stat-value" style="color:var(--blue);">${a.captaciones}</span>
          <span class="agent-stat-label">Captaciones</span>
        </div>
        <div class="agent-stat">
          <span class="agent-stat-value" style="color:var(--amber);">${a.visitas}</span>
          <span class="agent-stat-label">Visitas</span>
        </div>
        <div class="agent-stat">
          <span class="agent-stat-value" style="color:var(--purple);">${a.ofertas}</span>
          <span class="agent-stat-label">Ofertas</span>
        </div>
        <div class="agent-stat">
          <span class="agent-stat-value" style="color:var(--primary);">${a.cierres}</span>
          <span class="agent-stat-label">Cierres</span>
        </div>
      </div>
      <div style="font-size:11.5px; color:${days > 14 ? 'var(--red-dark)' : 'var(--text-muted)'}; font-weight:${days > 14 ? '700' : '500'};">
        ${days > 14 ? '⚠️' : '✅'} Última actividad: hace ${days} días
      </div>
      ${a.visitas > 0 && a.cierres / a.visitas < 0.15 ? '<div style="margin-top:6px; font-size:11px; background:var(--amber-light); color:var(--amber-dark); padding:4px 8px; border-radius:6px; font-weight:600;">💡 Muchas visitas, pocos cierres → Apoyo en negociación</div>' : ''}
    </div>`;
  }).join('');

  // Ranking Ventas
  renderRankingVentas(sorted);

  // Ranking Comisiones
  renderRankingComisiones();

  // Radar Charts
  const radarGrid = document.getElementById('radar-grid');
  radarGrid.innerHTML = sorted.map(a => `
    <div style="text-align:center;">
      <div style="font-size:13px; font-weight:700; color:var(--text-primary); margin-bottom:8px;">${a.nombre}</div>
      <canvas id="radar-${a.id}" width="180" height="180"></canvas>
    </div>
  `).join('');

  // Render radar charts after DOM update
  requestAnimationFrame(() => {
    sorted.forEach(a => renderRadarChart(`radar-${a.id}`, a));
  });
}

function renderRankingVentas(sorted) {
  const rankClasses = ['r1', 'r2', 'r3', 'r4'];
  const rankLabels = ['🥇', '🥈', '🥉', '4'];
  document.getElementById('ranking-ventas-tbody').innerHTML = sorted.map((a, i) => `
    <tr>
      <td><div class="rank-number ${rankClasses[i] || ''}">${rankLabels[i] || i + 1}</div></td>
      <td>
        <div style="display:flex; align-items:center; gap:8px;">
          <div style="width:28px; height:28px; background:${a.color}; border-radius:50%; display:flex; align-items:center; justify-content:center; color:white; font-size:11px; font-weight:700;">${a.iniciales}</div>
          <span style="font-size:13px; font-weight:600;">${a.nombre}</span>
        </div>
      </td>
      <td><strong style="color:var(--primary-dark);">${a.ventas}</strong></td>
      <td>${a.captaciones}</td>
      <td>${a.visitas}</td>
    </tr>
  `).join('');
}

function renderRankingComisiones() {
  const agentsWithComis = appData.agentes.map(a => {
    const total = appData.comisiones.filter(c => c.agenteId === a.id).reduce((s, c) => s + c.comision, 0);
    return { ...a, totalComision: total };
  }).sort((a, b) => b.totalComision - a.totalComision);

  const totalAll = agentsWithComis.reduce((s, a) => s + a.totalComision, 0);
  const rankClasses = ['r1', 'r2', 'r3', 'r4'];
  const rankLabels = ['🥇', '🥈', '🥉', '4'];

  document.getElementById('ranking-comisiones-tbody').innerHTML = agentsWithComis.map((a, i) => {
    const pct = totalAll > 0 ? Math.round((a.totalComision / totalAll) * 100) : 0;
    return `
    <tr>
      <td><div class="rank-number ${rankClasses[i] || ''}">${rankLabels[i] || i + 1}</div></td>
      <td>
        <div style="display:flex; align-items:center; gap:8px;">
          <div style="width:28px; height:28px; background:${a.color}; border-radius:50%; display:flex; align-items:center; justify-content:center; color:white; font-size:11px; font-weight:700;">${a.iniciales}</div>
          <span style="font-size:13px; font-weight:600;">${a.nombre}</span>
        </div>
      </td>
      <td><strong style="color:var(--primary-dark);">${fmtFull(a.totalComision)}</strong></td>
      <td>
        <div style="display:flex; align-items:center; gap:8px;">
          <div class="progress-bar" style="width:80px; margin:0;"><div class="progress-fill" style="width:${pct}%;"></div></div>
          <span style="font-size:12px; font-weight:600;">${pct}%</span>
        </div>
      </td>
    </tr>`;
  }).join('');
}

// ═══════════════════════════════════════════════
// 9. FINANCE MODULE
// ═══════════════════════════════════════════════

function renderFinanzas() {
  const last = appData.finanzas.mensual[appData.finanzas.mensual.length - 1];
  const ingresos = last.ingresos;
  const gastos = last.gastos;
  const margen = ((ingresos - gastos) / ingresos * 100).toFixed(1);

  document.getElementById('fin-ingresos').textContent = fmtFull(ingresos);
  document.getElementById('fin-gastos').textContent = fmtFull(gastos);
  document.getElementById('fin-margen-val').textContent = margen + '%';
  document.getElementById('margin-pct').textContent = margen + '%';

  // Update finance badge
  const pendientes = appData.comisiones.filter(c => c.estado === 'Pendiente').length;
  document.getElementById('badge-finanzas').textContent = pendientes;

  // Margin indicator
  const indicator = document.getElementById('margin-indicator');
  const margenNum = parseFloat(margen);
  indicator.className = 'margin-indicator ' + (margenNum >= 18 ? 'ok' : margenNum >= 12 ? 'warning' : 'danger');
  indicator.querySelector('.margin-label').textContent = margenNum >= 18 ? '✅ Margen saludable' : margenNum >= 12 ? '⚠️ Margen bajo' : '🚨 Margen crítico';

  // Commissions table
  renderComisionesTable();

  // Gastos table
  renderGastosTable();

  // Chart
  renderFinanzasChart();
}

function renderComisionesTable() {
  const tbody = document.getElementById('comisiones-tbody');
  const comisiones = [...appData.comisiones].sort((a, b) => {
    if (a.estado === 'Pendiente' && b.estado !== 'Pendiente') return -1;
    if (a.estado !== 'Pendiente' && b.estado === 'Pendiente') return 1;
    return 0;
  });

  tbody.innerHTML = comisiones.map(c => {
    const agent = getAgentById(c.agenteId);
    const prop = getPropById(c.propiedadId);
    return `
    <tr>
      <td>
        <div style="display:flex; align-items:center; gap:8px;">
          <div style="width:28px; height:28px; background:${agent.color}; border-radius:50%; display:flex; align-items:center; justify-content:center; color:white; font-size:10px; font-weight:700;">${agent.iniciales}</div>
          <span style="font-weight:600;">${agent.nombre}</span>
        </div>
      </td>
      <td><span style="font-size:12.5px;">${prop.direccion.substring(0, 30)}${prop.direccion.length > 30 ? '…' : ''}</span></td>
      <td><span style="font-weight:600;">${c.venta ? fmtFull(c.venta) : '—'}</span></td>
      <td><span class="amount-cell positive">${fmtFull(c.comision)}</span></td>
      <td><span class="badge ${c.estado === 'Pendiente' ? 'pendiente' : 'pagado'}">${c.estado}</span></td>
      <td>
        ${c.estado === 'Pendiente' ? `<button class="action-btn success" onclick="marcarComisionPagada('${c.id}')">✅ Pagar</button>` : `<span style="font-size:12px; color:var(--text-muted);">Pagado ${formatDate(c.fecha)}</span>`}
      </td>
    </tr>`;
  }).join('');
}

function renderGastosTable() {
  const tbody = document.getElementById('gastos-tbody');
  tbody.innerHTML = appData.finanzas.gastos.map(g => `
    <tr>
      <td><span style="font-size:13px;">${g.concepto}</span></td>
      <td><span class="amount-cell">${fmtFull(g.importe)}</span></td>
      <td><span class="badge ${g.estado === 'Pendiente' ? 'pendiente' : 'pagado'}">${g.estado}</span></td>
    </tr>
  `).join('');
}

// ═══════════════════════════════════════════════
// 10. REPORTES MODULE
// ═══════════════════════════════════════════════

function renderReportes() {
  // Summary from live data
  const activas = appData.propiedades.filter(p => p.estado !== 'Vendido').length;
  const visitasTotal = appData.visitas.length;
  const ofertasTotal = appData.propiedades.filter(p => p.estado === 'Con oferta').length;
  const ventasTotal = appData.propiedades.filter(p => p.estado === 'Vendido').length;
  const last = appData.finanzas.mensual[appData.finanzas.mensual.length - 1];
  const margen = ((last.ingresos - last.gastos) / last.ingresos * 100).toFixed(1);
  const comisTotal = appData.comisiones.filter(c => c.estado === 'Pagado').reduce((s, c) => s + c.comision, 0);

  document.getElementById('rep-activas').textContent = activas;
  document.getElementById('rep-visitas').textContent = visitasTotal;
  document.getElementById('rep-ofertas').textContent = ofertasTotal;
  document.getElementById('rep-ventas').textContent = ventasTotal;
  document.getElementById('rep-ingresos').textContent = fmtFull(last.ingresos);
  document.getElementById('rep-gastos').textContent = fmtFull(last.gastos);
  document.getElementById('rep-margen').textContent = margen + '%';
  document.getElementById('rep-comisiones').textContent = fmtFull(comisTotal);

  // Archive table
  const tbody = document.getElementById('reportes-archivo-tbody');
  tbody.innerHTML = appData.reportes.map(r => `
    <tr>
      <td><strong>${r.mes}</strong></td>
      <td>${r.ventas} ventas</td>
      <td style="color:var(--primary-dark); font-weight:700;">${r.margen}</td>
      <td>
        ${r.archivo
          ? `<button class="action-btn view" onclick="showToast('Descargando ${r.mes}…', 'success')">📥 Descargar</button>`
          : `<button class="action-btn edit" onclick="archivarMes('${r.mes}')">💾 Archivar</button>`
        }
      </td>
    </tr>
  `).join('');

  renderTendenciaChart();
}

function archivarMes(mes) {
  const rep = appData.reportes.find(r => r.mes === mes);
  if (rep) { rep.archivo = true; saveData(); renderReportes(); showToast(`Reporte de ${mes} archivado`, 'success'); }
}

// ═══════════════════════════════════════════════
// 11. MODALS
// ═══════════════════════════════════════════════

function openModal(id) {
  populateModalSelects(id);
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}

function populateModalSelects(modalId) {
  if (modalId === 'modal-nueva-propiedad') {
    const sel = document.getElementById('np-agente');
    sel.innerHTML = '<option value="">Seleccionar agente…</option>';
    appData.agentes.forEach(a => {
      const opt = document.createElement('option');
      opt.value = a.id;
      opt.textContent = a.nombre;
      sel.appendChild(opt);
    });
  }

  if (modalId === 'modal-nueva-visita') {
    const pSel = document.getElementById('nv-propiedad');
    pSel.innerHTML = '<option value="">Seleccionar propiedad…</option>';
    appData.propiedades.filter(p => p.estado !== 'Vendido').forEach(p => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = p.direccion;
      pSel.appendChild(opt);
    });

    const aSel = document.getElementById('nv-agente');
    aSel.innerHTML = '<option value="">Seleccionar agente…</option>';
    appData.agentes.forEach(a => {
      const opt = document.createElement('option');
      opt.value = a.id;
      opt.textContent = a.nombre;
      aSel.appendChild(opt);
    });

    // Default date to today
    document.getElementById('nv-fecha').value = new Date().toISOString().split('T')[0];
  }

  if (modalId === 'modal-cerrar-venta') {
    const sel = document.getElementById('cv-propiedad');
    sel.innerHTML = '<option value="">Seleccionar propiedad…</option>';
    appData.propiedades.filter(p => p.estado !== 'Vendido').forEach(p => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = p.direccion;
      sel.appendChild(opt);
    });
    document.getElementById('cv-fecha').value = new Date().toISOString().split('T')[0];

    // Live calculation
    ['cv-precio', 'cv-perito', 'cv-gestoria', 'cv-notaria', 'cv-otros', 'cv-propiedad'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', updateSalePreview);
    });
  }

  if (modalId === 'modal-pagar-comision') {
    const sel = document.getElementById('pc-agente');
    sel.innerHTML = '<option value="">Seleccionar agente…</option>';
    appData.agentes.forEach(a => {
      const opt = document.createElement('option');
      opt.value = a.id;
      opt.textContent = a.nombre;
      sel.appendChild(opt);
    });
    document.getElementById('pc-fecha').value = new Date().toISOString().split('T')[0];
  }
}

function updateSalePreview() {
  const propId = document.getElementById('cv-propiedad').value;
  const prop = propId ? getPropById(propId) : null;
  const precio = parseFloat(document.getElementById('cv-precio').value) || 0;
  const perito = parseFloat(document.getElementById('cv-perito').value) || 0;
  const gestoria = parseFloat(document.getElementById('cv-gestoria').value) || 0;
  const notaria = parseFloat(document.getElementById('cv-notaria').value) || 0;
  const otros = parseFloat(document.getElementById('cv-otros').value) || 0;

  const totalGastos = perito + gestoria + notaria + otros;
  const captacion = prop ? prop.precio : 0;
  const margenBruto = precio - captacion;
  const margenNeto = margenBruto - totalGastos;
  const margenPct = precio > 0 ? ((margenNeto / precio) * 100).toFixed(1) : '—';
  const comision = precio * 0.03;

  document.getElementById('cv-captacion-preview').textContent = captacion ? fmtFull(captacion) : '—';
  document.getElementById('cv-gastos-preview').textContent = fmtFull(totalGastos);
  document.getElementById('cv-margen-preview').textContent = precio > 0 ? `${fmtFull(margenNeto)} (${margenPct}%)` : '—';
  document.getElementById('cv-comision-preview').textContent = precio > 0 ? fmtFull(comision) : '—';
}

// ── Close on overlay click ──
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal(overlay.id);
  });
});

// ═══════════════════════════════════════════════
// 12. SAVE ACTIONS
// ═══════════════════════════════════════════════

function saveNewProperty() {
  const direccion = document.getElementById('np-direccion').value.trim();
  const tipo = document.getElementById('np-tipo').value;
  const zona = document.getElementById('np-zona').value;
  const precio = parseFloat(document.getElementById('np-precio').value);
  const agente = document.getElementById('np-agente').value;
  const notas = document.getElementById('np-notas').value.trim();

  if (!direccion || !tipo || !zona || !precio || !agente) {
    showToast('Por favor, rellena todos los campos obligatorios', 'error');
    return;
  }

  const newProp = {
    id: genId('P'),
    direccion, tipo, zona, precio, agente,
    estado: 'Captado',
    fechaEstado: new Date().toISOString().split('T')[0],
    notas,
  };

  appData.propiedades.push(newProp);

  // Update captaciones del agente
  const agenteObj = appData.agentes.find(a => a.id === agente);
  if (agenteObj) {
    agenteObj.captaciones++;
    agenteObj.ultimaActividad = new Date().toISOString().split('T')[0];
  }

  saveData();
  closeModal('modal-nueva-propiedad');
  showToast('Propiedad añadida correctamente', 'success');

  // Clear form
  ['np-direccion', 'np-precio', 'np-notas'].forEach(id => document.getElementById(id).value = '');
  ['np-tipo', 'np-zona', 'np-agente'].forEach(id => document.getElementById(id).value = '');

  // Refresh current view
  renderModule(currentModule);
}

function saveNewVisit() {
  const propiedadId = document.getElementById('nv-propiedad').value;
  const agenteId = document.getElementById('nv-agente').value;
  const cliente = document.getElementById('nv-cliente').value.trim();
  const fecha = document.getElementById('nv-fecha').value;
  const resultado = document.getElementById('nv-resultado').value;
  const notas = document.getElementById('nv-notas').value.trim();

  if (!propiedadId || !agenteId || !cliente || !fecha || !resultado) {
    showToast('Por favor, rellena todos los campos obligatorios', 'error');
    return;
  }

  const newVisit = { id: genId('V'), propiedadId, agenteId, cliente, fecha, resultado, notas };
  appData.visitas.push(newVisit);

  // Update agent stats
  const agenteObj = appData.agentes.find(a => a.id === agenteId);
  if (agenteObj) {
    agenteObj.visitas++;
    agenteObj.ultimaActividad = fecha;
  }

  // Update property state date (to reset stall counter if needed)
  const prop = appData.propiedades.find(p => p.id === propiedadId);
  if (prop && prop.estado === 'Captado') {
    prop.estado = 'En visitas';
    prop.fechaEstado = fecha;
  }

  saveData();
  closeModal('modal-nueva-visita');
  showToast('Visita registrada correctamente', 'success');

  // Clear
  ['nv-cliente', 'nv-notas'].forEach(id => document.getElementById(id).value = '');
  ['nv-propiedad', 'nv-agente', 'nv-resultado'].forEach(id => document.getElementById(id).value = '');

  renderModule(currentModule);
}

function openEstadoModal(propId) {
  const prop = getPropById(propId);
  document.getElementById('edit-prop-name').textContent = prop.direccion;
  document.getElementById('edit-prop-id').value = propId;
  document.getElementById('edit-estado').value = prop.estado;
  openModal('modal-editar-estado');
}

function saveEstadoChange() {
  const propId = document.getElementById('edit-prop-id').value;
  const nuevoEstado = document.getElementById('edit-estado').value;
  const prop = appData.propiedades.find(p => p.id === propId);

  if (prop) {
    prop.estado = nuevoEstado;
    prop.fechaEstado = new Date().toISOString().split('T')[0];
    if (nuevoEstado === 'Vendido') {
      openCerrarVentaModal(propId);
      closeModal('modal-editar-estado');
      return;
    }
    // Update agent offer count
    if (nuevoEstado === 'Con oferta') {
      const agente = appData.agentes.find(a => a.id === prop.agente);
      if (agente) agente.ofertas++;
    }
    saveData();
    closeModal('modal-editar-estado');
    showToast(`Estado actualizado a "${nuevoEstado}"`, 'success');
    renderModule(currentModule);
  }
}

function openCerrarVentaModal(propId) {
  openModal('modal-cerrar-venta');
  setTimeout(() => {
    const sel = document.getElementById('cv-propiedad');
    sel.value = propId;
    updateSalePreview();
  }, 50);
}

function saveSale() {
  const propId = document.getElementById('cv-propiedad').value;
  const precio = parseFloat(document.getElementById('cv-precio').value);
  const fecha = document.getElementById('cv-fecha').value;
  const notario = document.getElementById('cv-notario').value;
  const perito = parseFloat(document.getElementById('cv-perito').value) || 0;
  const gestoria = parseFloat(document.getElementById('cv-gestoria').value) || 0;
  const notaria = parseFloat(document.getElementById('cv-notaria').value) || 0;
  const otros = parseFloat(document.getElementById('cv-otros').value) || 0;

  if (!propId || !precio || !fecha) {
    showToast('Rellena los campos obligatorios: propiedad, precio y fecha', 'error');
    return;
  }

  const prop = appData.propiedades.find(p => p.id === propId);
  if (prop) {
    prop.estado = 'Vendido';
    prop.fechaEstado = fecha;
    prop.precioFinal = precio;
    prop.fechaFirma = fecha;
    prop.notario = notario;
    prop.gastos = { perito, gestoria, notaria, otros };

    // Add commission
    const comision = precio * 0.03;
    appData.comisiones.push({
      id: genId('C'),
      agenteId: prop.agente,
      propiedadId: propId,
      venta: precio,
      comision: Math.round(comision),
      estado: 'Pendiente',
      fecha,
    });

    // Update agent stats
    const agente = appData.agentes.find(a => a.id === prop.agente);
    if (agente) { agente.ventas++; agente.cierres++; agente.ultimaActividad = fecha; }

    // Reduce pending signatures
    if (appData.firmasPendientes > 0) appData.firmasPendientes--;

    saveData();
    closeModal('modal-cerrar-venta');
    showToast('🎉 ¡Venta registrada correctamente!', 'success');
    renderModule(currentModule);
  }
}

function marcarComisionPagada(id) {
  const com = appData.comisiones.find(c => c.id === id);
  if (com) {
    com.estado = 'Pagado';
    com.fecha = new Date().toISOString().split('T')[0];
    saveData();
    showToast('Comisión marcada como pagada', 'success');
    renderFinanzas();
  }
}

function saveComisionPago() {
  const agenteId = document.getElementById('pc-agente').value;
  const importe = parseFloat(document.getElementById('pc-importe').value);
  const fecha = document.getElementById('pc-fecha').value;

  if (!agenteId || !importe || !fecha) {
    showToast('Rellena todos los campos', 'error');
    return;
  }

  appData.comisiones.push({
    id: genId('C'),
    agenteId,
    propiedadId: '',
    venta: 0,
    comision: importe,
    estado: 'Pagado',
    fecha,
  });

  saveData();
  closeModal('modal-pagar-comision');
  showToast('Pago de comisión registrado', 'success');
  renderFinanzas();
}

// ═══════════════════════════════════════════════
// 13. TOAST NOTIFICATIONS
// ═══════════════════════════════════════════════

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icons = { success: '✅', warning: '⚠️', error: '❌', info: 'ℹ️' };
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || 'ℹ️'}</span>
    <span>${message}</span>
    <span class="toast-close" onclick="this.parentElement.remove()">✕</span>
  `;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 4000);
}

// ═══════════════════════════════════════════════
// 14. EXCEL EXPORT (SheetJS)
// ═══════════════════════════════════════════════

function exportExcel(tipo) {
  if (typeof XLSX === 'undefined') {
    showToast('Librería Excel no disponible. Verifica conexión a internet.', 'error');
    return;
  }

  const wb = XLSX.utils.book_new();
  const hoy = new Date().toLocaleDateString('es-ES');
  const fechaArchivo = new Date().toISOString().split('T')[0];

  // ── Hoja 1: PROPIEDADES ──
  const propHeaders = [
    'ID Propiedad', 'Dirección', 'Tipo de Inmueble', 'Zona', 'Estado Actual',
    'Precio Captación (€)', 'Precio Final Venta (€)', 'Agente Asignado',
    'Días en Estado Actual', 'Fecha Último Cambio Estado',
    'Notario', 'Fecha de Firma',
    'Gasto Perito (€)', 'Gasto Gestoría (€)', 'Gasto Notaría (€)', 'Otros Gastos (€)',
    'Total Gastos (€)', 'Margen Neto (€)', 'Margen Neto (%)', 'Notas'
  ];
  const propRows = appData.propiedades.map(p => {
    const agent = getAgentById(p.agente);
    const gastos = p.gastos || {};
    const totalGastos = (gastos.perito || 0) + (gastos.gestoria || 0) + (gastos.notaria || 0) + (gastos.otros || 0);
    const precioFinal = p.precioFinal || 0;
    const margenNeto = precioFinal > 0 ? precioFinal - p.precio - totalGastos : '';
    const margenPct = precioFinal > 0 ? ((margenNeto / precioFinal) * 100).toFixed(2) + '%' : '';
    return [
      p.id, p.direccion, p.tipo, p.zona, p.estado,
      p.precio, precioFinal || '', agent.nombre,
      daysSince(p.fechaEstado), p.fechaEstado || '',
      p.notario || '', p.fechaFirma || '',
      gastos.perito || 0, gastos.gestoria || 0, gastos.notaria || 0, gastos.otros || 0,
      totalGastos || '', margenNeto || '', margenPct,
      p.notas || ''
    ];
  });
  const wsProps = XLSX.utils.aoa_to_sheet([propHeaders, ...propRows]);
  // Column widths
  wsProps['!cols'] = [8, 35, 16, 12, 12, 18, 18, 20, 14, 20, 22, 14, 14, 14, 14, 14, 14, 14, 14, 30].map(w => ({ wch: w }));
  styleHeaderRow(wsProps, propHeaders.length);
  XLSX.utils.book_append_sheet(wb, wsProps, 'Propiedades');

  // ── Hoja 2: VISITAS ──
  const visitHeaders = [
    'ID Visita', 'Dirección Propiedad', 'Tipo Inmueble', 'Zona',
    'Estado Propiedad', 'Nombre Cliente', 'Agente', 'Fecha Visita',
    'Resultado', 'Notas / Observaciones'
  ];
  const visitRows = appData.visitas.map(v => {
    const prop = getPropById(v.propiedadId);
    const agent = getAgentById(v.agenteId);
    return [
      v.id, prop.direccion, prop.tipo || '', prop.zona || '',
      prop.estado || '', v.cliente, agent.nombre, v.fecha,
      v.resultado, v.notas || ''
    ];
  });
  const wsVisitas = XLSX.utils.aoa_to_sheet([visitHeaders, ...visitRows]);
  wsVisitas['!cols'] = [8, 35, 16, 12, 14, 22, 20, 14, 16, 40].map(w => ({ wch: w }));
  styleHeaderRow(wsVisitas, visitHeaders.length);
  XLSX.utils.book_append_sheet(wb, wsVisitas, 'Visitas');

  // ── Hoja 3: AGENTES ──
  const agentHeaders = [
    'ID Agente', 'Nombre Completo', 'Email', 'Teléfono',
    'Captaciones', 'Visitas Realizadas', 'Ofertas Presentadas', 'Cierres (Ventas)',
    'Ratio Cierre (%)', 'Comisión Total Generada (€)', 'Comisión Pendiente (€)',
    'Última Actividad', 'Días Sin Actividad'
  ];
  const agentRows = appData.agentes.map(a => {
    const comisTotal = appData.comisiones.filter(c => c.agenteId === a.id).reduce((s, c) => s + c.comision, 0);
    const comisPendiente = appData.comisiones.filter(c => c.agenteId === a.id && c.estado === 'Pendiente').reduce((s, c) => s + c.comision, 0);
    const ratio = a.visitas > 0 ? ((a.cierres / a.visitas) * 100).toFixed(1) + '%' : '0%';
    return [
      a.id, a.nombre, a.email, a.telefono,
      a.captaciones, a.visitas, a.ofertas, a.cierres,
      ratio, comisTotal, comisPendiente,
      a.ultimaActividad || '', daysSince(a.ultimaActividad)
    ];
  });
  const wsAgentes = XLSX.utils.aoa_to_sheet([agentHeaders, ...agentRows]);
  wsAgentes['!cols'] = [8, 22, 28, 16, 12, 14, 14, 12, 14, 22, 22, 14, 16].map(w => ({ wch: w }));
  styleHeaderRow(wsAgentes, agentHeaders.length);
  XLSX.utils.book_append_sheet(wb, wsAgentes, 'Agentes');

  // ── Hoja 4: FINANZAS Y COMISIONES ──
  const finHeaders = [
    'ID Comisión', 'Agente', 'Dirección Propiedad', 'Precio Venta (€)',
    'Comisión (€)', 'Porcentaje Comisión (%)', 'Estado Pago', 'Fecha'
  ];
  const finRows = appData.comisiones.map(c => {
    const agent = getAgentById(c.agenteId);
    const prop = getPropById(c.propiedadId);
    const pct = c.venta > 0 ? ((c.comision / c.venta) * 100).toFixed(2) + '%' : '';
    return [
      c.id, agent.nombre, prop.direccion,
      c.venta || '', c.comision, pct,
      c.estado, c.fecha || ''
    ];
  });
  const wsFinanzas = XLSX.utils.aoa_to_sheet([finHeaders, ...finRows]);
  wsFinanzas['!cols'] = [10, 22, 35, 16, 14, 18, 14, 14].map(w => ({ wch: w }));
  styleHeaderRow(wsFinanzas, finHeaders.length);
  XLSX.utils.book_append_sheet(wb, wsFinanzas, 'Comisiones');

  // ── Hoja 5: RESUMEN MENSUAL ──
  const resumenHeaders = ['Mes', 'Ingresos (€)', 'Gastos (€)', 'Margen Neto (€)', 'Margen Neto (%)'];
  const resumenRows = appData.finanzas.mensual.map(m => {
    const margenNeto = m.ingresos - m.gastos;
    const margenPct = ((margenNeto / m.ingresos) * 100).toFixed(2) + '%';
    return [m.mes, m.ingresos, m.gastos, margenNeto, margenPct];
  });
  const wsResumen = XLSX.utils.aoa_to_sheet([resumenHeaders, ...resumenRows]);
  wsResumen['!cols'] = [10, 16, 14, 16, 16].map(w => ({ wch: w }));
  styleHeaderRow(wsResumen, resumenHeaders.length);
  XLSX.utils.book_append_sheet(wb, wsResumen, 'Resumen Financiero');

  // Download
  const fileName = `BlancaFlor_CRM_${fechaArchivo}.xlsx`;
  XLSX.writeFile(wb, fileName);
  showToast(`📊 Excel exportado: ${fileName}`, 'success');
}

// Helper: style the first row (header) of a worksheet
function styleHeaderRow(ws, numCols) {
  if (!ws['!ref']) return;
  for (let c = 0; c < numCols; c++) {
    const cellAddr = XLSX.utils.encode_cell({ r: 0, c });
    if (!ws[cellAddr]) continue;
    ws[cellAddr].s = {
      font: { bold: true, color: { rgb: 'FFFFFF' } },
      fill: { fgColor: { rgb: '16a34a' } },
      alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
      border: {
        bottom: { style: 'medium', color: { rgb: '15803d' } }
      }
    };
  }
}

// ── archivarMesActual ──
function archivarMesActual() {
  const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
                 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const now = new Date();
  const mesNombre = meses[now.getMonth()] + ' ' + now.getFullYear();
  const last = appData.finanzas.mensual[appData.finanzas.mensual.length - 1];
  const margen = last ? ((last.ingresos - last.gastos) / last.ingresos * 100).toFixed(1) + '%' : '0%';
  const ventas = appData.propiedades.filter(p => p.estado === 'Vendido' && p.fechaFirma && new Date(p.fechaFirma).getMonth() === now.getMonth()).length;

  const existing = appData.reportes.find(r => r.mes === mesNombre);
  if (existing) {
    existing.archivo = true;
    existing.ventas = ventas;
    existing.margen = margen;
  } else {
    appData.reportes.push({ mes: mesNombre, ventas, margen, archivo: true });
  }
  saveData();
  renderReportes();
  showToast(`Reporte de ${mesNombre} archivado`, 'success');
}

// ═══════════════════════════════════════════════
// 15. GLOBAL SEARCH (Ctrl+K)
// ═══════════════════════════════════════════════

document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    document.getElementById('global-search').focus();
  }
});

// ═══════════════════════════════════════════════
// 16. HANDLE NEW ACTION
// ═══════════════════════════════════════════════

function handleNewAction() {
  const actionMap = {
    dashboard: () => openModal('modal-nueva-propiedad'),
    propiedades: () => openModal('modal-nueva-propiedad'),
    visitas: () => openModal('modal-nueva-visita'),
    agentes: () => showToast('Módulo de alta de agentes en desarrollo', 'warning'),
    finanzas: () => openModal('modal-pagar-comision'),
    reportes: () => exportPDF(),
  };
  actionMap[currentModule]?.();
}

// ═══════════════════════════════════════════════
// 17. INIT
// ═══════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
  // Set header date
  const now = new Date();
  document.getElementById('header-date').textContent = now.toLocaleDateString('es-ES', {
    weekday: 'short', day: 'numeric', month: 'short'
  });

  // Initial render
  renderDashboard();
});
