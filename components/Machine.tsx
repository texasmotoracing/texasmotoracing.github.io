import { dimensions, specs, site, asset } from '@/data/site';

const inch = (mm: number) => (mm / 25.4).toFixed(1);
const fmt = (m: number) => `${Math.round(m * 1000).toLocaleString('en-US')} mm · ${inch(m * 1000)} in`;

/** One horizontal dimension: extension lines down from two points, an arrowed line, and its label. */
function HDim({ x1, x2, yFrom1, yFrom2, y, label }: { x1: number; x2: number; yFrom1: number; yFrom2: number; y: number; label: string }) {
  return (
    <g className="dim">
      <line className="dim-ext" x1={x1} y1={yFrom1} x2={x1} y2={y + 14} />
      <line className="dim-ext" x1={x2} y1={yFrom2} x2={x2} y2={y + 14} />
      <line x1={x1} y1={y} x2={x2} y2={y} markerStart="url(#dim-tick)" markerEnd="url(#dim-tick)" />
      <text x={(x1 + x2) / 2} y={y - 14} textAnchor="middle">{label}</text>
    </g>
  );
}

function VDim({ x, y1, y2, label }: { x: number; y1: number; y2: number; label: string }) {
  return (
    <g className="dim">
      <line x1={x} y1={y1} x2={x} y2={y2} markerStart="url(#dim-tick)" markerEnd="url(#dim-tick)" />
      <text x={x + 16} y={(y1 + y2) / 2} dominantBaseline="middle">{label}</text>
    </g>
  );
}

/** The machine: blueprint elevations drawn from the master CAD, then the spec sheet. */
export default function Machine() {
  const s = dimensions.side; const f = dimensions.front;
  const sx = (m: number) => (m - s.x0) * s.px; const sy = (m: number) => (s.y1 - m) * s.px;
  const fx = (m: number) => (m - f.x0) * f.px; const fy = (m: number) => (f.y1 - m) * f.px;
  const extra = 240; // room under each drawing for the dimension lines
  return (
    <section id="machine">
      <div className="wrap">
        <p className="eyebrow"><span className="lap">03</span>The machine</p>
        <h2>MotoStudent eFuel · No. {site.bikeNumber}</h2>
        <p className="lede">
          We compete in the combustion category. The organiser leases each team a four-stroke competition
          engine and supplies slicks; everything around it — frame, swingarm, suspension, bodywork, wiring,
          cooling — is ours to design and build.
        </p>

        <div className="blueprint">
          <div className="bp-views">
            <figure className="bp-view bp-view--side">
              <svg viewBox={`0 0 ${s.w} ${s.h + extra}`} role="img" aria-label={`Side elevation. Wheelbase ${fmt(s.frontAxle - s.rearAxle)}, overall length ${fmt(s.front - s.rear)}, height ${fmt(s.height)}.`}>
                <defs>
                  <marker id="dim-tick" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="12" markerHeight="12" orient="auto">
                    <line x1="5" y1="0" x2="5" y2="10" className="dim-tick" />
                  </marker>
                </defs>
                <image href={asset(s.src)} width={s.w} height={s.h} />
                <line className="dim-ground" x1={0} y1={sy(0)} x2={s.w} y2={sy(0)} />
                <HDim x1={sx(s.rearAxle)} x2={sx(s.frontAxle)} yFrom1={sy(0.3)} yFrom2={sy(0.29)} y={sy(0) + 95} label={`Wheelbase ${fmt(s.frontAxle - s.rearAxle)}`} />
                <HDim x1={sx(s.rear)} x2={sx(s.front)} yFrom1={sy(0.3)} yFrom2={sy(0.29)} y={sy(0) + 200} label={`Length ${fmt(s.front - s.rear)}`} />
                <VDim x={sx(s.front) + 60} y1={sy(0)} y2={sy(s.height)} label={`${Math.round(s.height * 1000).toLocaleString('en-US')} mm`} />
              </svg>
              <figcaption>A · Side elevation</figcaption>
            </figure>
            <figure className="bp-view bp-view--front">
              <svg viewBox={`0 0 ${f.w} ${f.h + extra}`} role="img" aria-label={`Front elevation. Overall width ${fmt(f.right - f.left)}.`}>
                <image href={asset(f.src)} width={f.w} height={f.h} />
                <line className="dim-ground" x1={0} y1={fy(0)} x2={f.w} y2={fy(0)} />
                {/* the front view looks back at the bike, so the rider's right (+z) is on screen-left */}
                <HDim x1={fx(-f.right)} x2={fx(-f.left)} yFrom1={fy(0.9)} yFrom2={fy(0.9)} y={fy(0) + 95} label={`${Math.round((f.right - f.left) * 1000)} mm`} />
              </svg>
              <figcaption>B · Front elevation</figcaption>
            </figure>
          </div>
          <div className="bp-title" aria-hidden="true">
            <span><b>TMR-26</b> General arrangement</span>
            <span>Source: master CAD</span>
            <span>Units: mm</span>
            <span>Sheet 1 / 1</span>
          </div>
        </div>

        <dl className="spec">
          {dimensions.specs.map((d) => (
            <div key={d.k}>
              <dt>{d.k}</dt>
              <dd>{d.mm !== undefined ? <>{d.mm.toLocaleString('en-US')} mm <span className="muted">· {inch(d.mm)} in</span></> : d.v}</dd>
            </div>
          ))}
          {specs.map((d) => (
            <div key={d.k}><dt>{d.k}</dt><dd>{d.v}</dd></div>
          ))}
        </dl>
        <p className="muted aside">
          A single-track vehicle is a different problem from a car: the engine is a stressed structural member
          of the frame, stability depends on steering geometry and gyroscopic effects, and the rider is an
          actively repositioned fraction of total system mass. {dimensions.caption}
        </p>
      </div>
    </section>
  );
}
