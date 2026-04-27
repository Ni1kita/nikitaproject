const KEY = 'attendance_data';

function getData() {
  const saved = localStorage.getItem(KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  return [];
}

function saveData(arr) {
  localStorage.setItem(KEY, JSON.stringify(arr));
}

function addRecord(record) {
  const arr = getData();
  arr.push(record);
  saveData(arr);
}

function deleteRecord(id) {
  const arr = getData().filter(function(r) {
    return r.id !== id;
  });
  saveData(arr);
}

function togglePresent(id, value) {
  const arr = getData().map(function(r) {
    if (r.id === id) {
      r.present = value;
    }
    return r;
  });
  saveData(arr);
}

function loadSampleData() {
  if (getData().length === 0) {
    const sample = [
      { id: '1001', name: 'Иванов Дмитрий', group: 'ИТ-21', subject: 'Математика', date: '2025-03-10', present: true, note: '' },
      { id: '1002', name: 'Петрова Анна', group: 'ИТ-21', subject: 'Физика', date: '2025-03-10', present: false, note: 'Болезнь' },
      { id: '1003', name: 'Сидоров Кирилл', group: 'ИТ-22', subject: 'История', date: '2025-03-11', present: true, note: '' },
      { id: '1004', name: 'Козлова Мария', group: 'ИТ-22', subject: 'Математика', date: '2025-03-11', present: false, note: 'Опоздала' },
      { id: '1005', name: 'Новиков Алексей', group: 'ИТ-21', subject: 'Физика', date: '2025-03-12', present: true, note: '' }
    ];
    saveData(sample);
  }
}
