const dayKey = (d) => new Date(d).toLocaleDateString("en-CA");

export function summarise(history) {
  const now = new Date();
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7));
  const days = new Set(history.map((s) => dayKey(s.date)));
  const d = new Date();
  if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1);
  let streak = 0;
  for (; days.has(dayKey(d)); d.setDate(d.getDate() - 1)) streak++;
  return {
    total: history.length,
    streak,
    minutes: history.reduce((a, s) => a + s.minutes, 0),
    week: history.filter((s) => new Date(s.date) >= monday).length,
  };
}

