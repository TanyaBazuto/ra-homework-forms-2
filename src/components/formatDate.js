export default function formatDate(date) {
  const parts = date.split('-');
  const day = parts[2].padStart(2, '0');
  const month = parts[1].padStart(2, '0');
  const year = parts[0];
  return `${day}.${month}.${year}`
};