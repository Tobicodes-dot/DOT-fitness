import { useState } from "react";
import { Check, Play } from "lucide-react";
import { Panel, Ring, Sessions } from "../ui/ui";
import { workout } from "../../data/workout";

const same = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();
const weekDays = () => {
  const n = new Date();
  return Array.from({ length: 7 }, (_, i) => new Date(n.getFullYear(), n.getMonth(), n.getDate() - ((n.getDay() + 6) % 7) + i));
};
const Bar = ({ value }) => <div className="h-1.5 overflow-hidden rounded-full bg-white/10"><div className="grow h-full rounded-full bg-[#C6FF3D]" style={{ width: `${value}%` }} /></div>;

export function Today({ start }) {
  return (
    <Panel delay={1} className="hero flex min-h-80 flex-col justify-end md:col-span-2 lg:order-3 lg:col-span-4">
      <p className="text-sm font-semibold text-[#C6FF3D]">Today’s workout</p>
      <h2 className="mt-1 text-4xl font-black">{workout.name}</h2>
      <p className="mt-2 text-sm text-neutral-200">{workout.muscles.join(", ")}</p>
      <p className="text-sm text-neutral-300">{workout.exercises.length} exercises, about {workout.minutes} minutes</p>
      <button onClick={start} className="btn btn-lime mt-5 self-start"><Play size={16} />Start workout</button>
    </Panel>
  );
}

export function Recovery({ history }) {
  const rows = workout.muscles.map((m) => {
    const last = history.find((s) => s.muscles.includes(m));
    return [m, last ? Math.min(100, Math.round(((Date.now() - new Date(last.date)) / 1728e5) * 100)) : 100];
  });
  const next = [...rows].sort((a, b) => b[1] - a[1])[0];
  return (
    <Panel title="Recovery" delay={2} className="lg:order-5 lg:col-span-5">
      {rows.map(([m, v]) => (
        <div key={m} className="mb-4">
          <p className="mb-1.5 flex justify-between text-sm"><span>{m}</span><span className="text-neutral-400">{v === 100 ? "Ready" : `${v}% recovered`}</span></p>
          <Bar value={v} />
        </div>
      ))}
      <p className="text-sm">{next[1] === 100 ? `Priority: ${next[0]} is ready to train.` : "All three are still recovering."}</p>
      <p className="mt-1 text-xs text-neutral-400">Simple estimate: 48 hours after a logged session.</p>
    </Panel>
  );
}

export function Performance({ history, stats, target }) {
  const value = Math.min(100, Math.round((stats.week / target) * 100));
  const days = weekDays();
  const prev = new Date(days[0]); prev.setDate(prev.getDate() - 7);
  const lastWeek = history.filter((s) => new Date(s.date) >= prev && new Date(s.date) < days[0]).length;
  const goal = [1, 5, 10, 25, 50, 100].find((n) => n > stats.total) ?? stats.total + 50;
  return (
    <Panel title="Weekly performance" delay={3} className="lg:order-4 lg:col-span-3">
      <div className="flex justify-center"><Ring value={value} label="Weekly consistency" /></div>
      <p className="mt-3 text-center text-sm">{stats.week} of {target} planned sessions</p>
      <div className="my-4 grid grid-cols-7 gap-1">
        {days.map((d) => <span key={+d} title={d.toDateString()} className={`h-6 rounded-full ${history.some((s) => same(s.date, d)) ? "bg-[#C6FF3D]" : "bg-white/10"}`} />)}
      </div>
      <p className="text-xs text-neutral-400">Last week: {lastWeek} sessions. Next milestone: {goal} workouts.</p>
    </Panel>
  );
}

export function Schedule({ history }) {
  const [day, setDay] = useState(new Date());
  const done = history.filter((s) => same(s.date, day));
  const isToday = same(day, new Date());
  return (
    <Panel title="Training schedule" delay={4} className="lg:order-1 lg:col-span-3">
      <div className="grid grid-cols-7 gap-1">
        {weekDays().map((d) => (
          <button key={+d} onClick={() => setDay(d)} aria-pressed={same(d, day)} aria-label={d.toDateString()} className={`rounded-full py-2 text-center text-[10px] transition ${same(d, day) ? "bg-[#C6FF3D] font-bold text-[#080808]" : "bg-white/10"}`}>
            <b className="block text-xs">{d.getDate()}</b>{d.toLocaleDateString("en", { weekday: "narrow" })}
          </button>
        ))}
      </div>
      <ul className="mt-4 space-y-3 text-sm">
        {done.map((s) => <li key={s.date}><Check size={14} className="mr-2 inline text-[#C6FF3D]" />{s.name}<span className="block text-xs text-neutral-400">{s.muscles.join(", ")}. {s.minutes} min, completed</span></li>)}
        {isToday && !done.length && <li>{workout.name}<span className="block text-xs text-neutral-400">{workout.muscles.join(", ")}. {workout.minutes} min, not done yet</span></li>}
        {!isToday && !done.length && <li className="text-neutral-400">Nothing logged. Scheduling is not built yet.</li>}
      </ul>
    </Panel>
  );
}

export function Stats({ stats }) {
  return (
    <Panel title="Training statistics" delay={5} className="lg:order-2 lg:col-span-5">
      <p className="text-7xl font-black">{stats.total}<span className="ml-2 text-base font-medium text-neutral-400">total workouts</span></p>
      <dl className="mt-6 grid grid-cols-3 gap-2">
        {[["This week", stats.week], ["Minutes", stats.minutes], ["Day streak", stats.streak]].map(([l, v]) => (
          <div key={l} className="rounded-2xl bg-white/[.06] p-3"><dd className="text-3xl font-bold">{v}</dd><dt className="text-xs text-neutral-400">{l}</dt></div>
        ))}
      </dl>
    </Panel>
  );
}

export function Focus({ go }) {
  return (
    <Panel delay={6} className="focus lg:order-6 lg:col-span-4">
      <p className="text-xs font-semibold text-neutral-400">Placeholder, progression tracking coming soon</p>
      <h3 className="mt-6 text-3xl font-black">Push-up progression</h3>
      <p className="mt-2 text-sm text-neutral-300">For now, explore the push-up variations in your library.</p>
      <button className="btn mt-5" onClick={() => go("Exercise Library")}>Browse exercises</button>
    </Panel>
  );
}

export function Recent({ history, go }) {
  return (
    <Panel title="Recent activity" delay={7} className="md:col-span-2 lg:order-7 lg:col-span-12">
      <Sessions items={history.slice(0, 3)} />
      <button className="btn mt-3" onClick={() => go("Training History")}>View history</button>
    </Panel>
  );
}
