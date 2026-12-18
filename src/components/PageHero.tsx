import Link from "next/link";
import { JsonLd, breadcrumbLd } from "@/lib/seo";

export function PageHero({ eyebrow, title, lede, crumbs, children }: {
  eyebrow: string; title: React.ReactNode; lede?: React.ReactNode; crumbs: { name: string; path: string }[]; children?: React.ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <nav aria-label="Breadcrumb" style={{ fontSize: ".85rem", color: "var(--muted-d)", marginBottom: 22 }}>
          <Link href="/" style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>Home</Link>
          {crumbs.map(c => <span key={c.path}> / <span aria-current="page">{c.name}</span></span>)}
        </nav>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {lede && <p className="lede" style={{ maxWidth: "60ch" }}>{lede}</p>}
        {children}
      </div>
      <JsonLd data={breadcrumbLd(crumbs)} />
    </section>
  );
}

/** Light content band used on inner pages. */
export function Band({ children, light = true, id, style }: { children: React.ReactNode; light?: boolean; id?: string; style?: React.CSSProperties }) {
  return <section id={id} className={light ? "light" : undefined} style={{ padding: "clamp(70px,10vw,120px) 0", ...style }}><div className="wrap">{children}</div></section>;
}
