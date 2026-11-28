import { DiagramFrame } from "./DiagramFrame";
import d from "./Diagram.module.css";
import s from "./YardDiagram.module.css";

// Made-up spots for an illustrative mockup. angle = slanted spot.
const spots: { id: string; occupied: boolean; angle?: number }[] = [
  { id: "B11", occupied: true },
  { id: "B12", occupied: false },
  { id: "B13", occupied: true, angle: -14 },
  { id: "B14", occupied: true },
  { id: "B15", occupied: true },
  { id: "B16", occupied: true, angle: 12 },
  { id: "B17", occupied: false },
];

/** Yard inventory: trailer spots with detection boxes, slanted spots matched correctly. */
export function YardDiagram({ tag, fig }: { tag: string; fig?: string }) {
  return (
    <DiagramFrame
      tag={tag}
      fig={fig}
      label="Illustrative mockup of yard inventory: a row of trailer parking spots seen from above, each detected trailer outlined. Two slanted spots show the old capture misreading them next to the offset capture matching the trailer correctly."
    >
      <div className={s.wrap}>
        <div className={s.legend}>
          <span className={d.k}>Spot inventory · Row B</span>
          <span className={s.keys}>
            <span className={s.key}>
              <i className={s.keyOk} /> Offset capture (matched)
            </span>
            <span className={s.key}>
              <i className={s.keyMiss} /> Old capture (misread)
            </span>
          </span>
        </div>
        <div className={`${s.row} reveal-seq`}>
          {spots.map((sp) => (
            <div key={sp.id} className={s.spot}>
              <div className={s.bay} style={sp.angle ? { transform: `rotate(${sp.angle}deg)` } : undefined}>
                {sp.occupied && (
                  <>
                    <span className={s.trailer} />
                    <span className={s.box} />
                  </>
                )}
              </div>
              {sp.angle && <span className={s.naive} />}
              <span className={`${d.k} ${s.id}`}>{sp.id}</span>
              <span className={sp.angle ? s.statusSlant : s.status}>{sp.angle ? "Slanted · matched" : sp.occupied ? "Occupied" : "Empty"}</span>
            </div>
          ))}
        </div>
      </div>
    </DiagramFrame>
  );
}
