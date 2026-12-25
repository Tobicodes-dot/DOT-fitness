import { useState } from "react";
import { Play } from "lucide-react";
import Dashboard from "./components/Dashboard/Dashboard";
import MobileNav from "./components/MobileNav/MobileNav";
import Session from "./components/Session/Session";
import { Panel, Ring, Sessions } from "./components/ui/ui";
import { workout } from "./data/workout";
import { useSaved } from "./hooks/useSaved";
import { summarise } from "./utils/summarise";

const NAV = [["Overview", "Dashboard"], ["Workouts", "My Workouts"], ["Exercises", "Exercise Library"], ["Progress", "Progress"], ["Profile", "Settings"]];
const PARENT = { "Training History": "Progress", Nutrition: "Settings" };

export default function App() {
  const [page, setPage] = useState("Dashboard");
  const [history, setHistory] = useSaved("dot-history", []);
  const [target, setTarget] = useSaved("dot-target", 4);
  const [open, setOpen] = useState(false);
  const [startedAt, setStartedAt] = useState(null);
  const [done, setDone] = useState([]);
  const stats = summarise(history);

  const go = (p) => { setPage(p); };
  const start = () => { setStartedAt((t) => t ?? Date.now()); setOpen(true); };
  const toggle = (n) => setDone((d) => (d.includes(n) ? d.filter((x) => x !== n) : [...d, n]));
  const finish = () => {
    const completed = workout.exercises.filter((e) => done.includes(e.name));
    setHistory([{ date: new Date().toISOString(), name: workout.name, count: completed.length, minutes: Math.max(1, Math.round((Date.now() - startedAt) / 60000)), muscles: [...new Set(completed.flatMap((e) => e.muscles))] }, ...history]);
    setDone([]); setStartedAt(null); setOpen(false);
  };

  return (
    <div className="min-h-screen p-3 md:p-5">
      <div className="backdrop" aria-hidden="true" />
      <header className="rise mx-auto mb-4 hidden max-w-7xl items-center justify-between lg:flex">
        <p className="text-2xl font-black">.<span className="text-[#C6FF3D]">Fitness</span></p>
        <nav className="flex gap-2" aria-label="Primary">
          {NAV.map(([label, target]) => {
            const on = (PARENT[page] || page) === target;
            return <button key={label} onClick={() => go(target)} aria-current={on ? "page" : undefined} className={`btn !rounded-full ${on ? "btn-lime" : ""}`}>{label}</button>;
          })}
        </nav>
        <button onClick={() => go("Settings")} aria-label="Profile" className="grid h-11 w-11 place-items-center rounded-full border border-[#C6FF3D] bg-[#111] font-bold">M</button>
      </header>

      <main className="mx-auto max-w-7xl pb-48 lg:pb-0">
        <header className="rise mb-5 flex flex-wrap items-center gap-3 py-2">
          <div className="mr-auto">
            <h1 className="text-2xl font-bold md:text-3xl">{page === "Dashboard" ? "Hi, Michael" : page}</h1>
            <p className="text-sm text-neutral-300">{new Date().toLocaleDateString("en", { weekday: "long", day: "numeric", month: "long" })}. Show up and do the work.</p>
          </div>
          <button className="btn btn-lime" onClick={start}><Play size={16} />{startedAt ? "Resume workout" : "Start workout"}</button>
        </header>

        <div key={page}>
          {(page === "Progress" || page === "Settings") && <div className="mb-4 flex gap-2">
            {page === "Progress" ? <button className="btn" onClick={() => go("Training History")}>Training history</button> : <button className="btn" onClick={() => go("Nutrition")}>Nutrition</button>}
          </div>}
          {page === "Dashboard" && <Dashboard {...{ history, stats, target, start, go }} />}
          {page === "My Workouts" && <Panel title={workout.name}><p className="mb-4 text-sm text-neutral-300">{workout.muscles.join(", ")}</p><button className="btn btn-lime" onClick={start}>Open session</button></Panel>}
          {page === "Exercise Library" && <div className="grid gap-4 md:grid-cols-2">{workout.exercises.map((e, i) => <Panel key={e.name} title={e.name} delay={i}><p className="text-sm text-neutral-300">{e.muscles.join(", ")}. {e.sets}</p></Panel>)}</div>}
          {page === "Training History" && <Panel title="All sessions"><Sessions items={history} /></Panel>}
          {page === "Progress" && <Panel title="This week"><div className="flex flex-wrap items-center gap-6"><Ring label="Weekly goal" value={Math.min(100, Math.round((stats.week / target) * 100))} /><p className="text-sm text-neutral-300">{stats.total} workouts, {stats.minutes} minutes in total</p></div></Panel>}
          {page === "Nutrition" && <Panel title="Nutrition"><p className="text-sm text-neutral-300">This module is not built yet.</p></Panel>}
          {page === "Settings" && <Panel title="Training profile"><label className="flex items-center gap-3 text-sm">Weekly workout target<select value={target} onChange={(e) => setTarget(Number(e.target.value))} className="rounded-lg bg-[#111] p-2">{[1, 2, 3, 4, 5, 6, 7].map((n) => <option key={n}>{n}</option>)}</select></label></Panel>}
        </div>
      </main>
      <MobileNav {...{ page, go, startedAt }} count={done.length} resume={start} />
      <Session {...{ open, done, toggle, finish }} close={() => setOpen(false)} />
    </div>
  );
}
