import type { LegalPage } from "@/content/types";
import { PageHero, Band } from "./PageHero";

export function Legal({ page }: { page: LegalPage }) {
  return (
    <>
      <PageHero eyebrow={`Updated ${page.updated}`} crumbs={[{ name: page.title, path: `/${page.slug}` }]} title={page.title} lede={page.intro} />
      <Band>
        <div className="prose-legal">
          {page.sections.map(s => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.body.length > 1 ? <ul>{s.body.map(b => <li key={b}>{b}</li>)}</ul> : <p>{s.body[0]}</p>}
            </section>
          ))}
        </div>
      </Band>
    </>
  );
}
