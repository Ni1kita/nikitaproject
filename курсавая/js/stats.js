function renderStats() {
  const records = getData();
  const total = records.length;
  const present = records.filter(function(r) { return r.present; }).length;
  const absent = total - present;
  const rate = total > 0 ? Math.round((present / total) * 100) : 0;

  document.getElementById('statTotal').textContent = total;
  document.getElementById('statPresent').textContent = present;
  document.getElementById('statAbsent').textContent = absent;
  document.getElementById('statRate').textContent = rate + '%';

  renderByGroup(records);
  renderBySubject(records);
}

function renderByGroup(records) {
  const container = document.getElementById('groupBars');
  const groups = {};
  records.forEach(function(r) {
    if (!groups[r.group]) groups[r.group] = { present: 0, total: 0 };
    groups[r.group].total++;
    if (r.present) groups[r.group].present++;
  });

  let html = '';
  Object.keys(groups).sort().forEach(function(name) {
    const g = groups[name];
    const pct = Math.round((g.present / g.total) * 100);
    html += '<div class="bar-row">' +
      '<span class="bar-name">' + safe(name) + '</span>' +
      '<div class="bar-track"><div class="bar-fill" style="width:' + pct + '%"></div></div>' +
      '<span class="bar-pct">' + pct + '%</span>' +
    '</div>';
  });

  container.innerHTML = html || '<p style="color:#999">Нет данных</p>';
}

function renderBySubject(records) {
  const container = document.getElementById('subjectBars');
  const subjects = {};
  records.forEach(function(r) {
    if (!subjects[r.subject]) subjects[r.subject] = { present: 0, total: 0 };
    subjects[r.subject].total++;
    if (r.present) subjects[r.subject].present++;
  });

  let html = '';
  Object.keys(subjects).sort().forEach(function(name) {
    const s = subjects[name];
    const pct = Math.round((s.present / s.total) * 100);
    html += '<div class="bar-row">' +
      '<span class="bar-name">' + safe(name) + '</span>' +
      '<div class="bar-track"><div class="bar-fill" style="width:' + pct + '%"></div></div>' +
      '<span class="bar-pct">' + pct + '%</span>' +
    '</div>';
  });

  container.innerHTML = html || '<p style="color:#999">Нет данных</p>';
}

renderStats();
