import s from "../styles/site.module.css";

// The hero's schedule board: what the first six weeks with me look like.
// Columns 1–6 are weeks; column 7 is "after launch".
const rows = [
  { name: "Discovery", note: "Scope, prototype and a fixed price", start: 1, span: 1, kind: "discovery" },
  { name: "Build", note: "A working demo every week", start: 2, span: 4, kind: "build" },
  { name: "Launch", note: "Live, in your own accounts", start: 6, span: 1, kind: "launch" },
  { name: "Part-time CTO", note: "Optional, month to month", start: 6, span: 2, kind: "cto" },
] as const;

const BuildBoard = () => (
  <figure className={s.board} aria-label="A typical six-week MVP schedule">
    <figcaption className={s.boardTitle}>
      <span>A typical build</span>
      <span className={s.boardMeta}>6 weeks to launch</span>
    </figcaption>

    <div className={s.boardHead} aria-hidden="true">
      <span className={s.boardLabelCell} />
      <div className={s.boardTrack}>
        {[1, 2, 3, 4, 5, 6].map((w) => (
          <span key={w} className={s.boardWeek}>
            <span className={s.wkPrefix}>Wk </span>
            {w}
          </span>
        ))}
        <span className={s.boardWeek}>After</span>
      </div>
    </div>

    <ol className={s.boardRows}>
      {rows.map((r, i) => (
        <li key={r.name} className={s.boardRow}>
          <div className={s.boardLabelCell}>
            <span className={s.boardName}>{r.name}</span>
            <span className={s.boardNote}>{r.note}</span>
          </div>
          <div className={s.boardTrack}>
            <span
              className={`${s.bar} ${s[`bar_${r.kind}`]}`}
              style={{ gridColumn: `${r.start} / span ${r.span}`, animationDelay: `${300 + i * 220}ms` }}
            >
              {r.kind === "build" &&
                [0, 1, 2, 3].map((d) => <span key={d} className={s.demoTick} style={{ left: `${(d + 1) * 25 - 12.5}%` }} />)}
            </span>
          </div>
        </li>
      ))}
    </ol>

    <div className={s.boardFoot}>
      <span>
        <span className={s.legendTick} /> Weekly demo
      </span>
      <span>
        <span className={s.legendMarker} /> Launch day
      </span>
    </div>
  </figure>
);

export default BuildBoard;
