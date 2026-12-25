import { useEffect, useState } from "react";
import "./Loader.css";

const PLATES = [{ h: 112, w: 18 }, { h: 88, w: 14 }, { h: 60, w: 11 }];
const WORDS = ["Discipline", "Over", "Temptation"];

function Side({ flip }) {
  return (
    <div className={`flex items-center gap-1 ${flip ? "flex-row-reverse" : ""}`}>
      {PLATES.map((p, i) => (
        <span key={i} className={`plate ${i === 0 ? "plate-lime" : ""}`} style={{ height: p.h, width: p.w, "--from": flip ? "-45vw" : "45vw", animationDelay: `${250 + i * 500}ms` }} />
      ))}
    </div>
  );
}

export default function Loader({ children }) {
  const [percent, setPercent] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const begin = Date.now();
    const tick = setInterval(() => setPercent(Math.min(100, Math.round((Date.now() - begin) / 20))), 30);
    const lift = setTimeout(() => setLeaving(true), 2300);
    const end = setTimeout(() => setDone(true), 2900);
    return () => { clearInterval(tick); clearTimeout(lift); clearTimeout(end); };
  }, []);

  if (done) return children;
  return (
    <div className={`loader ${leaving ? "loader-out" : ""}`} role="status" aria-label="Loading D.O.T Fitness">
      <p className="ghost" aria-hidden="true">D.O.T</p>
      <div className="barbell" aria-hidden="true">
        <Side flip />
        <div className="shaft"><span className="text-3xl font-black">D.O.T<span className="text-[#C6FF3D]">.</span></span></div>
        <Side />
      </div>
      <p className="flex gap-2 text-lg font-bold" aria-hidden="true">
        {WORDS.map((w, i) => <span key={w} className="word" style={{ animationDelay: `${250 + i * 500}ms` }}>{w}</span>)}
      </p>
      <p className="text-sm tabular-nums text-neutral-400" aria-hidden="true">{percent}%</p>
    </div>
  );
}
