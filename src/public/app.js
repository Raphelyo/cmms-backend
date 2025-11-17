async function j(url, opts) {
  const r = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...opts });
  if (!r.ok) throw new Error(`${r.status} ${r.statusText}`);
  return r.json();
}

function setText(id, txt) { const el = document.getElementById(id); if (el) el.textContent = txt; }

async function loadResumo() {
  try {
    const data = await j('/dashboard/resumo');
    setText('kpi-os', data?.ordens_total ?? '0');
    setText('kpi-os-foot', `${data?.ordens_abertas ?? 0} abertas / ${data?.ordens_em_andamento ?? 0} em andamento`);
    setText('kpi-done', data?.ordens_fechadas ?? '0');
    setText('kpi-cost', (data?.custos_total ?? 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 }));
    setText('kpi-c30', data?.ciclos_30 ?? '0');
    setText('kpi-c90', data?.ciclos_90 ?? '0');
  } catch (e) {
    console.error(e);
    setText('kpi-os', '—'); setText('kpi-os-foot', 'erro ao consultar');
  }
}

function statusBadge(st) {
  const span = document.createElement('span');
  span.className = `status ${st}`;
  span.textContent = st;
  return span;
}

async function loadOrdens() {
  const tbody = document.querySelector('#tbl-ordens tbody');
  tbody.innerHTML = `<tr><td colspan="4" class="muted">carregando…</td></tr>`;
  try {
    const list = await j('/ordens');
    tbody.innerHTML = '';
    (list || []).slice(0,10).forEach(o => {
      const tr = document.createElement('tr');
      const tdId = document.createElement('td'); tdId.textContent = o.id;
      const tdCod = document.createElement('td'); tdCod.textContent = o.codigo_os || '—';
      const tdDesc = document.createElement('td'); tdDesc.textContent = o.descricao || '';
      const tdSt = document.createElement('td'); tdSt.appendChild(statusBadge(o.status || 'aberta'));
      tr.append(tdId, tdCod, tdDesc, tdSt);
      tbody.appendChild(tr);
    });
    if (!tbody.children.length) {
      tbody.innerHTML = `<tr><td colspan="4" class="muted">vazio</td></tr>`;
    }
  } catch (e) {
    console.error(e);
    tbody.innerHTML = `<tr><td colspan="4" class="muted">erro ao consultar /ordens</td></tr>`;
  }
}

async function createOS(ev) {
  ev.preventDefault();
  const msg = document.getElementById('msg');
  msg.textContent = '';
  const eq = Number(document.getElementById('eq').value);
  const descricao = document.getElementById('desc').value || '';
  try {
    const created = await j('/ordens', {
      method: 'POST',
      body: JSON.stringify({ equipamento_id: eq, descricao })
    });
    msg.textContent = `OS criada: ID ${created?.id} | código ${created?.codigo_os || '—'}`;
    document.getElementById('form-os').reset();
    await Promise.all([loadResumo(), loadOrdens()]);
  } catch (e) {
    msg.textContent = `Falha ao criar OS: ${e.message}`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadResumo();
  loadOrdens();
  document.getElementById('form-os').addEventListener('submit', createOS);
  document.getElementById('btn-refresh').addEventListener('click', () => {
    loadResumo();
    loadOrdens();
  });
});
