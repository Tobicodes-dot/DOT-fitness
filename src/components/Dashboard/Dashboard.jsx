import { Focus, Performance, Recent, Recovery, Schedule, Stats, Today } from "./cards";
import "./Dashboard.css";

export default function Dashboard(props) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
      <Today {...props} />
      <Recovery {...props} />
      <Performance {...props} />
      <Schedule {...props} />
      <Stats {...props} />
      <Focus {...props} />
      <Recent {...props} />
    </div>
  );
}
