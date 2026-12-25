import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { workout } from "../../data/workout";

export default function Session({ open, done, toggle, close, finish }) {
  const ref = useRef(null);
  useEffect(() => {
    if (open && !ref.current.open) ref.current.showModal();
    if (!open) ref.current.close();
  }, [open]);
  return (
    <dialog ref={ref} onClose={close} aria-label={workout.name} className="modal">
      <div className="mb-4 flex justify-between">
        <h3 className="text-xl font-bold">{workout.name}</h3>
        <button onClick={close} aria-label="Close"><X /></button>
      </div>
      {workout.exercises.map((e) => (
        <label key={e.name} className="flex cursor-pointer items-center gap-3 py-3 text-sm">
          <input type="checkbox" className="h-5 w-5 accent-[#C6FF3D]" checked={done.includes(e.name)} onChange={() => toggle(e.name)} />
          {e.name}<span className="ml-auto text-neutral-400">{e.sets}</span>
        </label>
      ))}
      <button className="btn btn-lime mt-4 w-full" disabled={!done.length} onClick={finish}>Finish and save</button>
    </dialog>
  );
}
