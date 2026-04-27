function formatDate(str) {
  if (!str) return '-';
  const parts = str.split('-');
  return parts[2] + '.' + parts[1] + '.' + parts[0];
}

function safe(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
