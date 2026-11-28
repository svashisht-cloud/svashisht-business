import { DiagramFrame } from "./DiagramFrame";
import d from "./Diagram.module.css";
import s from "./FleetDiagram.module.css";

type Status = "auto" | "paused" | "assist";

// Made-up trucks for an illustrative mockup.
const trucks: { id: string; status: Status; detail: string; x: string; y: string; selected?: boolean; moving?: boolean }[] = [
  { id: "03", status: "auto", detail: "Autonomous · To D4", x: "18%", y: "47%", selected: true, moving: true },
  { id: "07", status: "paused", detail: "Paused", x: "62%", y: "47%" },
  { id: "11", status: "assist", detail: "Needs assist", x: "40%", y: "76%" },
  { id: "14", status: "auto", detail: "Autonomous · Parking", x: "76%", y: "76%" },
];

const doors = ["D1", "D2", "D3", "D4", "D5", "D6"];

/** Fleet ops: a live yard map plus a control panel to monitor and control trucks. */
export function FleetDiagram({ tag, fig }: { tag: string; fig?: string }) {
  return (
    <DiagramFrame
      tag={tag}
      fig={fig}
      label="Illustrative mockup of a fleet operations dashboard: a live yard map with dock doors and autonomous trucks, next to a panel listing each truck's status with pause, resume and stop controls."
    >
      <div className={`${s.wrap} reveal-seq`}>
        <div className={s.map}>
          <span className={`${d.k} ${s.mapLabel}`}>
            <span className={s.live}>●</span> Yard map · live
          </span>
          <div className={s.doors}>
            {doors.map((x) => (
              <span key={x} className={x === "D4" ? s.doorTarget : s.door}>
                {x}
              </span>
            ))}
          </div>
          <span className={s.lane} style={{ top: "52%" }} />
          <span className={s.lane} style={{ top: "81%" }} />
          {trucks.map((t) => (
            <span
              key={t.id}
              className={`${s.truck} ${s[t.status]} ${t.selected ? s.selected : ""} ${t.moving ? s.moving : ""}`}
              style={{ left: t.x, top: t.y }}
            >
              <span className={s.cab} />
              <span className={s.truckId}>{t.id}</span>
            </span>
          ))}
        </div>

        <div className={s.panel}>
          <span className={d.k}>Fleet · 4 trucks</span>
          <ul className={`${s.list} reveal-seq`}>
            {trucks.map((t) => (
              <li key={t.id} className={t.selected ? s.rowSelected : s.row}>
                <span className={`${s.dot} ${s[t.status]}`} />
                <span className={s.rowText}>
                  <b>Truck {t.id}</b>
                  <span>{t.detail}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className={s.controls}>
            <span>Pause</span>
            <span>Resume</span>
            <span className={s.stop}>Stop</span>
          </div>
        </div>
      </div>
    </DiagramFrame>
  );
}
