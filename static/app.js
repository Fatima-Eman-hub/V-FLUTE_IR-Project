// New Gradio-like UI script
const tabBtns = document.querySelectorAll('.tab-btn');
const panels = document.querySelectorAll('.tab-panel');
const examples = document.querySelectorAll('.example');
const queryInput = document.getElementById('query-input');
const analyzeBtn = document.getElementById('analyze-btn');
const clearBtn = document.getElementById('clear-btn');
const imgWeight = document.getElementById('img-weight');
const labelOut = document.getElementById('label-out');
const sarcasmOut = document.getElementById('sarcasm-out');
const bestImg = document.getElementById('best-img');
const reasoningOut = document.getElementById('reasoning-out');
const rankingTable = document.getElementById('ranking-table');
const galleryOut = document.getElementById('gallery-out');
const loadGalleryBtn = document.getElementById('load-gallery');
const refreshPerf = document.getElementById('refresh-perf');
const perfTable = document.getElementById('perf-table');
const refreshHistory = document.getElementById('refresh-history');
const historyTable = document.getElementById('history-table');

let sessionHistory = [];
let lastResults = [];

function showTab(id) {
  panels.forEach(p => p.style.display = p.id === id ? '' : 'none');
  tabBtns.forEach(b => b.classList.toggle('selected', b.dataset.tab === id));
}

tabBtns.forEach(b => b.addEventListener('click', () => showTab(b.dataset.tab)));
examples.forEach(btn => btn.addEventListener('click', () => { queryInput.value = btn.textContent; }));

function renderRanking(results) {
  if (!results || results.length === 0) { rankingTable.innerHTML = 'No results'; return; }
  lastResults = results;
  const rows = results.map((it, i) => `<div style="padding:8px 0;border-bottom:1px solid var(--border)"><strong>#${i+1}</strong> ${it.claim} — <em>${it.label}</em> <span style="float:right">${it.score}</span></div>`).join('');
  rankingTable.innerHTML = rows;
}

function renderGallery(results) {
  if (!results || results.length <= 1) { galleryOut.innerHTML = '<div class="table-box">No gallery images available</div>'; return; }
  galleryOut.innerHTML = results.slice(1).map(it=> `<div><img src="" alt="image"><div style="font-size:13px;padding-top:6px">${it.claim}</div></div>`).join('');
}

async function runQuery(query, weight) {
  if (!query) return;
  labelOut.textContent = '...';
  sarcasmOut.textContent = '...';
  reasoningOut.value = 'Running...';
  try {
    const resp = await fetch('/api/search', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({query}) });
    const data = await resp.json();
    const results = data.results || [];
    renderRanking(results);
    renderGallery(results);
    // simple outputs
    labelOut.innerHTML = results[0] ? `<strong>${results[0].label}</strong>` : '—';
    sarcasmOut.innerHTML = data.analysis && data.analysis.terms && data.analysis.terms.length>0 ? data.analysis.terms.join(', ') : 'No';
    reasoningOut.value = data.results && data.results[0] ? data.results[0].explanation : 'No explanation.';
    // best image placeholder
    bestImg.src = '';

    sessionHistory.unshift({ query, resultCount: results.length, ts: Date.now() });
    sessionHistory = sessionHistory.slice(0,10);
    historyTable.innerHTML = sessionHistory.map(h => `<div class="arch-step"><div class="arch-body"><div><strong>${h.query}</strong></div><div style="color:var(--muted);font-size:13px">${h.resultCount} results · ${new Date(h.ts).toLocaleString()}</div></div></div>`).join('');

    // switch to gallery to view
    showTab('gallery');
  } catch (e) {
    reasoningOut.value = 'Search failed.';
    labelOut.textContent = '—';
  }
}

analyzeBtn.addEventListener('click', () => runQuery(queryInput.value.trim(), parseFloat(imgWeight.value)));
clearBtn.addEventListener('click', () => { queryInput.value=''; labelOut.textContent='—'; sarcasmOut.textContent='—'; reasoningOut.value=''; rankingTable.innerHTML='No results'; galleryOut.innerHTML=''; });
loadGalleryBtn && loadGalleryBtn.addEventListener('click', () => renderGallery(lastResults));
refreshPerf && refreshPerf.addEventListener('click', () => { perfTable.innerHTML = '<div class="table-box">Performance refreshed</div>'; });
refreshHistory && refreshHistory.addEventListener('click', () => { historyTable.innerHTML = sessionHistory.length ? sessionHistory.map(h=>`<div>${h.query}</div>`).join('') : '<div class="table-box">No history</div>'; });

// initial
showTab('home');
