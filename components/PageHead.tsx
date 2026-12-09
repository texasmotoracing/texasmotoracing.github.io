/** Title block at the top of every page except home (the header is fixed, so it pads for it). */
export default function PageHead({ kicker, title, lede }: { kicker: string; title: string; lede?: string }) {
  return (
    <section className="page-head">
      <div className="shell">
        <p className="eyebrow">{kicker}</p>
        <h1 className="page-title">{title}</h1>
        {lede && <p className="section-lede">{lede}</p>}
      </div>
    </section>
  );
}
