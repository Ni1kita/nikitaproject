loadSampleData();
const tbody = document.getElementById('records');
const searchInput = document.getElementById('search');
const groupFilter = document.getElementById('filterGroup');
const statusFilter = document.getElementById('filterStatus');
const totalEl = document.getElementById('totalCount');
const presentEl = document.getElementById('presentCount');
const absentEl = document.getElementById('absentCount');
const rateEl = document.getElementById('rateCount');

function fillGroupFilter() {
  const records = getData();
  const groups = [];
  records.forEach(function(r) {
    if (groups.indexOf(r.group) === -1) groups.push(r.group);
  });
  groups.sort();
  groupFilter.innerHTML = '<option value="">Все группы</option>';
  groups.forEach(function(g) {
    groupFilter.innerHTML += '<option value="' + safe(g) + '">' + safe(g) + '</option>';
  });
}

function updateStats() {
  const all = getData();
  const total = all.length;
  const present = all.filter(function(r) { return r.present; }).length;
  const absent = total - present;
  const rate = total > 0 ? Math.round((present / total) * 100) : 0;
  totalEl.textContent = total;
  presentEl.textContent = present;
  absentEl.textContent = absent;
  rateEl.textContent = rate + '%';
}

function getFiltered() {
  const query = searchInput.value.toLowerCase().trim();
  const group = groupFilter.value;
  const status = statusFilter.value;
  return getData().filter(function(r) {
    const matchSearch = !query ||
      r.name.toLowerCase().includes(query) ||
      r.subject.toLowerCase().includes(query) ||
      r.group.toLowerCase().includes(query);
    const matchGroup = !group || r.group === group;
    const matchStatus = status === '' ||
      (status === 'present' && r.present) ||
      (status === 'absent' && !r.present);
    return matchSearch && matchGroup && matchStatus;
  });
}

function renderTable() {
  updateStats();
  const records = getFiltered();

  if (records.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7"><div class="empty-msg">Записей не найдено</div></td></tr>';
    return;
  }

  tbody.innerHTML = '';
  records.forEach(function(r) {
    const badge = r.present
      ? '<span class="badge badge-present">Присутствовал</span>'
      : '<span class="badge badge-absent">Отсутствовал</span>';

    const row = document.createElement('tr');
    row.innerHTML =
      '<td>' + safe(r.name) + '</td>' +
      '<td>' + safe(r.group) + '</td>' +
      '<td class="hide-mobile">' + safe(r.subject) + '</td>' +
      '<td class="hide-mobile">' + formatDate(r.date) + '</td>' +
      '<td><label style="display:flex;align-items:center;gap:8px;cursor:pointer">' +
        '<input type="checkbox" class="toggle" data-id="' + r.id + '"' + (r.present ? ' checked' : '') + '>' +
        badge +
      '</label></td>' +
      '<td class="hide-mobile">' + (r.note ? safe(r.note) : '—') + '</td>' +
      '<td><button class="btn-delete" data-id="' + r.id + '">Удалить</button></td>';
    tbody.appendChild(row);
  });

  tbody.querySelectorAll('.toggle').forEach(function(checkbox) {
    checkbox.addEventListener('change', function() {
      togglePresent(this.dataset.id, this.checked);
      renderTable();
    });
  });

  tbody.querySelectorAll('.btn-delete').forEach(function(btn) {
    btn.addEventListener('click', function() {
      const ok = confirm('Вы уверены, что хотите удалить эту запись?');
      if (ok) {
        deleteRecord(this.dataset.id);
        fillGroupFilter();
        renderTable();
      }
    });
  });
}

searchInput.addEventListener('input', function() { renderTable(); });
groupFilter.addEventListener('change', function() { renderTable(); });
statusFilter.addEventListener('change', function() { renderTable(); });

fillGroupFilter();
renderTable();
