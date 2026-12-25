import { useEffect, useRef, useState } from "react";
import { ChartNoAxesCombined, ChevronDown, Dumbbell, Home, ListChecks, Play, User, X } from "lucide-react";
import { workout } from "../../data/workout";
import "./MobileNav.css";

const TABS = [
  ["Home", "Dashboard", Home],
  ["Workouts", "My Workouts", Dumbbell],
  ["Exercises", "Exercise Library", ListChecks],
  ["Progress", "Progress", ChartNoAxesCombined],
  ["Profile", "Settings", User],
];
const PARENT = { "Training History": "Progress", Nutrition: "Settings" };

function useCompact(threshold = 24) {
  const [compact, setCompact] = useState(false);
  const anchor = useRef(0);
  const state = useRef(false);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const y = Math.min(Math.max(scrollY, 0), max); // ignore iOS rubber-banding
      const set = (v) => { state.current = v; setCompact(v); };
      // While already in a state, the anchor follows the furthest point reached.
      if (state.current ? y > anchor.current : y < anchor.current) anchor.current = y;
      if (y < threshold) { set(false); anchor.current = y; }
      else if (Math.abs(y - anchor.current) > threshold) { set(y > anchor.current); anchor.current = y; }
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [threshold]);
  return compact;
}

function WorkoutPill({ startedAt, count, resume, compact }) {
  const [expanded, setExpanded] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    setExpanded(false);
    if (!startedAt) return;
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [startedAt]);

  const secs = Math.max(0, Math.floor((now - startedAt) / 1000));
  const time = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;
  const hidden = !startedAt && (dismissed || compact);
  const act = () => { setExpanded(false); resume(); };

  return (
    <div className={`glass fab ${expanded ? "fab-open" : ""} ${hidden ? "fab-hidden" : ""}`} inert={hidden}>
      <button className="fab-head" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
        <span className={`dot ${startedAt ? "dot-live" : ""}`} />
        <span className="truncate">{startedAt ? workout.name : "Up next: " + workout.name}</span>
        {startedAt ? <b className="tabular-nums">{time}</b> : null}
        {expanded && <ChevronDown size={16} />}
      </button>
      {expanded && (
        <div className="fab-body">
          <p>{startedAt ? `${count} of ${workout.exercises.length} exercises ticked` : `About ${workout.minutes} minutes, ${workout.exercises.length} exercises`}</p>
          <button className="fab-action" onClick={act}><Play size={14} />{startedAt ? "Return to workout" : "Start workout"}</button>
          {!startedAt && <button className="fab-dismiss" onClick={() => setDismissed(true)}><X size={14} />Dismiss</button>}
        </div>
      )}
    </div>
  );
}

export default function MobileNav({ page, go, ...session }) {
  const compact = useCompact();
  const index = TABS.findIndex(([, p]) => p === (PARENT[page] || page));
  return (
    <div className="lg:hidden">
      <div className={`dock ${compact ? "dock-compact" : ""}`}>
        <WorkoutPill compact={compact} {...session} />
        <nav className="glass bar" aria-label="Main">
          <div className="track">
            <span className="slider" style={{ translate: `${index * 100}% 0` }} />
            {TABS.map(([label, target, Icon], i) => (
              <button key={label} aria-label={label} aria-current={i === index ? "page" : undefined} onClick={() => { go(target); scrollTo(0, 0); }} className={`tab ${i === index ? "tab-on" : ""}`}>
                <Icon size={20} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
}
