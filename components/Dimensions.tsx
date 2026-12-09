import { dimensions, asset } from '@/data/site';

const inch = (mm: number) => (mm / 25.4).toFixed(1);
const fmt = (m: number) => `${inch(m * 1000)} in (${Math.round(m * 1000).toLocaleString('en-US')} mm)`;

/** One horizontal dimension: extension lines down from two points, an arrowed line, and its label. */
function HDim({ x1, x2, yFrom1, yFrom2, y, label }: { x1: number; x2: number; yFrom1: number; yFrom2: number; y: number; label: string }) {
  return (
    <g className="dim">
      <line className="dim-ext" x1={x1} y1={yFrom1} x2={x1} y2={y + 14} />
      <line className="dim-ext" x1={x2} y1={yFrom2} x2={x2} y2={y + 14} />
      <line x1={x1} y1={y} x2={x2} y2={y} markerStart="url(#dim-tick)" markerEnd="url(#dim-tick)" />
      <text x={(x1 + x2) / 2} y={y - 12} textAnchor="middle">{label}</text>
    </g>
  );
}

function VDim({ x, y1, y2, label }: { x: number; y1: number; y2: number; label: string }) {
  return (
    <g className="dim">
      <line x1={x} y1={y1} x2={x} y2={y2} markerStart="url(#dim-tick)" markerEnd="url(#dim-tick)" />
      <text x={x + 14} y={(y1 + y2) / 2} dominantBaseline="middle">{label}</text>
    </g>
  );
}

export default function Dimensions() {
  const s = dimensions.side; const f = dimensions.front;
  const sx = (m: number) => (m - s.x0) * s.px; const sy = (m: number) => (s.y1 - m) * s.px;
  const fx = (m: number) => (m - f.x0) * f.px; const fy = (m: number) => (f.y1 - m) * f.px;
  const extra = 230; // room under each drawing for the dimension lines
  return (
    <section id="dimensions" className="section section--sheet">
      <div className="shell">
        <div className="section-intro">
          <h2 className="section-title">Vehicle dimensions</h2>
          <p className="section-lede">{dimensions.caption}</p>
        </div>
        <div className="elevations">
          <figure className="elevation elevation--side">
            <svg viewBox={`0 0 ${s.w} ${s.h + extra}`} role="img" aria-label={`Side elevation. Wheelbase ${fmt(s.frontAxle - s.rearAxle)}, overall length ${fmt(s.front - s.rear)}.`}>
              <defs>
                <marker id="dim-tick" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="12" markerHeight="12" orient="auto">
                  <line x1="5" y1="0" x2="5" y2="10" className="dim-tick" />
                </marker>
              </defs>
              <image href={asset(s.src)} width={s.w} height={s.h} />
              <line className="dim-ground" x1={0} y1={sy(0)} x2={s.w} y2={sy(0)} />
              <HDim x1={sx(s.rearAxle)} x2={sx(s.frontAxle)} yFrom1={sy(0.3)} yFrom2={sy(0.29)} y={sy(0) + 90} label={fmt(s.frontAxle - s.rearAxle)} />
              <HDim x1={sx(s.rear)} x2={sx(s.front)} yFrom1={sy(0.3)} yFrom2={sy(0.29)} y={sy(0) + 190} label={fmt(s.front - s.rear)} />
              <VDim x={sx(s.front) + 60} y1={sy(0)} y2={sy(s.height)} label={fmt(s.height)} />
            </svg>
            <figcaption>Side elevation</figcaption>
          </figure>
          <figure className="elevation elevation--front">
            <svg viewBox={`0 0 ${f.w} ${f.h + extra}`} role="img" aria-label={`Front elevation. Overall width ${fmt(f.right - f.left)}.`}>
              <image href={asset(f.src)} width={f.w} height={f.h} />
              <line className="dim-ground" x1={0} y1={fy(0)} x2={f.w} y2={fy(0)} />
              {/* the front view looks back at the bike, so the rider's right (+z) is on screen-left */}
              <HDim x1={fx(-f.right)} x2={fx(-f.left)} yFrom1={fy(0.9)} yFrom2={fy(0.9)} y={fy(0) + 90} label={fmt(f.right - f.left)} />
            </svg>
            <figcaption>Front elevation</figcaption>
          </figure>
        </div>
        <dl className="spec-table">
          {dimensions.specs.map((d) => (
            <div key={d.k} className="spec-row">
              <dt>{d.k}</dt>
              <dd>
                {d.mm !== undefined
                  ? <><span className="spec-in">{inch(d.mm)} in</span><span className="spec-mm">{d.mm.toLocaleString('en-US')} mm</span></>
                  : <span className="spec-in">{d.v}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
