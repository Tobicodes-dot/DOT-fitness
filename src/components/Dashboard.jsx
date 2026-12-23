import { Play } from "lucide-react";
import { Panel, Ring, Sessions } from "./ui";
import { workout } from "../data";

export default function Dashboard({ history, stats, target, start, go }) {
  const done = Math.min(stats.week, target);
  const last = {};
  history.forEach((s) => s.muscles.forEach((m) => (last[m] ??= s.date)));
  const ago = (date) => {
    const n = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(date).setHours(0, 0, 0, 0)) / 864e5);
    return n === 0 ? "Trained today" : n === 1 ? "Trained yesterday" : `Trained ${n} days ago`;
  };
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-12">
      <Panel className="md:col-span-2 xl:col-span-12" delay={1}>
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[["Total workouts", stats.total], ["Day streak", stats.streak], ["Training minutes", stats.minutes], ["This week", stats.week]].map(([l, v]) => (
            <div key={l}><dt className="text-xs text-neutral-400">{l}</dt><dd className="text-3xl font-bold">{v}</dd></div>
          ))}
        </dl>
      </Panel>
      <Panel title="Today’s workout" delay={2} className="xl:col-span-5">
        <p className="text-3xl font-bold">{workout.name}</p>
        <p className="mt-2 text-sm text-neutral-300">{workout.muscles.join(", ")}</p>
        <p className="mt-1 text-sm text-neutral-400">About {workout.minutes} minutes, {workout.exercises.length} exercises</p>
        <button onClick={start} className="btn btn-lime mt-6"><Play size={16} /> Start workout</button>
      </Panel>
      <Panel title="Weekly goal" delay={3} className="xl:col-span-3">
        <div className="flex flex-col items-center gap-3">
          <Ring value={Math.round((done / target) * 100)} label="Weekly goal" />
          <p className="text-center text-sm text-neutral-300">{stats.week} of {target} sessions, {target - done} remaining</p>
        </div>
      </Panel>
      <Panel title="Recovery" delay={4} className="xl:col-span-4">
        {[...workout.muscles].map((m) => (
          <p key={m} className="flex justify-between py-2 text-sm"><span>{m}</span><span className="text-neutral-400">{last[m] ? ago(last[m]) : "No session logged"}</span></p>
        ))}
        <p className="mt-3 border-t border-white/10 pt-3 text-xs text-neutral-400">Readiness scoring is not built yet.</p>
      </Panel>
      <Panel title="Recent activity" delay={5} className="xl:col-span-8"><Sessions items={history.slice(0, 3)} /></Panel>
      <Panel title="Quick actions" delay={6} className="xl:col-span-4">
        <div className="grid gap-2">
          <button className="btn" disabled>Generate workout (coming soon)</button>
          <button className="btn" onClick={() => go("Exercise Library")}>Browse exercises</button>
          <button className="btn" onClick={() => go("Training History")}>View training history</button>
        </div>
      </Panel>
    </div>
  );
}
