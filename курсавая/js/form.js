const dateInput = document.getElementById('date');
if (dateInput) {
  const today = new Date();
  const y = today.getFullYear();
  const m = String(today.getMonth() + 1).padStart(2, '0');
  const d = String(today.getDate()).padStart(2, '0');
  dateInput.value = y + '-' + m + '-' + d;
}

document.querySelectorAll('.form-group input, .form-group select').forEach(function(el) {
  el.addEventListener('input', function() { this.classList.remove('error'); });
  el.addEventListener('change', function() { this.classList.remove('error'); });
});

function validateForm(data) {
  const errors = [];
  if (!data.name.trim())    errors.push('Имя студента');
  if (!data.group.trim())   errors.push('Группа');
  if (!data.subject.trim()) errors.push('Предмет');
  if (!data.date)           errors.push('Дата занятия');
  return errors;
}

document.getElementById('saveBtn').addEventListener('click', function() {
  const nameEl    = document.getElementById('studentName');
  const groupEl   = document.getElementById('group');
  const subjectEl = document.getElementById('subject');
  const dateEl    = document.getElementById('date');
  const presentEl = document.getElementById('present');
  const noteEl    = document.getElementById('note');

  const data = {
    name:    nameEl.value,
    group:   groupEl.value,
    subject: subjectEl.value,
    date:    dateEl.value,
    present: presentEl.value === 'true',
    note:    noteEl.value
  };

  const errors = validateForm(data);

  if (errors.length > 0) {
    if (!data.name.trim())    nameEl.classList.add('error');
    if (!data.group.trim())   groupEl.classList.add('error');
    if (!data.subject.trim()) subjectEl.classList.add('error');
    if (!data.date)           dateEl.classList.add('error');
    alert('Заполните обязательные поля:\n- ' + errors.join('\n- '));
    return;
  }

  const newRecord = {
    id:      Date.now().toString(),
    name:    data.name.trim(),
    group:   data.group.trim(),
    subject: data.subject.trim(),
    date:    data.date,
    present: data.present,
    note:    data.note.trim()
  };

  addRecord(newRecord);
  window.location.href = 'index.html';
});
