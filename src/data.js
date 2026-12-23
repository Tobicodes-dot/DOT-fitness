import { useEffect, useState } from "react";

export const workout = {
  name: "Push strength",
  muscles: ["Chest", "Shoulders", "Triceps"],
  minutes: 35,
  exercises: [
    { name: "Push-ups", sets: "3 × 12", muscles: ["Chest", "Triceps"] },
    { name: "Pike push-ups", sets: "3 × 8", muscles: ["Shoulders"] },
    { name: "Chair dips", sets: "3 × 10", muscles: ["Triceps"] },
    { name: "Diamond push-ups", sets: "2 × 8", muscles: ["Triceps", "Chest"] },
  ],
};

export function useSaved(key, initial) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial; } catch { return initial; }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
  }, [key, value]);
  return [value, setValue];
}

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
