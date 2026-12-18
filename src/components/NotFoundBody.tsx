import Link from "next/link";

export function NotFoundBody() {
  return (
    <section className="page-hero" style={{ minHeight: "70vh" }}>
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1>This road <em>doesn&rsquo;t go anywhere.</em></h1>
        <p className="lede">The page you were looking for has moved or never existed.</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
          <Link href="/" className="btn btn-green">Back to home <span className="arr">→</span></Link>
          <Link href="/contact" className="btn btn-ghost">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
