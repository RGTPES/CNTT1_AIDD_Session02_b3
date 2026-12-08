const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
];
function markDone(list, id) {
  return list.map(t => (t.id === id ? { ...t, done: true } : t));
}
function isValidDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}
function addTask(list, title, due) {
  if (typeof title !== 'string' || title.trim() === '') {
    throw new Error('Tiêu đề phải là chuỗi khác rỗng');
  }
  const trimmed = title.trim();
  if (trimmed.length > 60) {
    throw new Error('Tiêu đề tối đa 60 ký tự');
  }
  if (due !== null && !isValidDate(due)) {
    throw new Error('Hạn phải là null hoặc ngày có thật dạng YYYY-MM-DD');
  }
  let maxId = 0;
  for (const item of list) {
    const match = typeof item.id === 'string' && item.id.match(/^T(\d+)$/);
    if (match) {
      const num = Number(match[1]);
      if (num > maxId) maxId = num;
    }
  }
  const task = { id: `T${maxId + 1}`, title: trimmed, due, done: false };
  return [...list, task];
}
module.exports = { tasks, markDone, addTask };
