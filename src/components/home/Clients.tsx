import type { Client, Content } from "@/content/types";
import { Split } from "@/components/Split";

function Tile({ c }: { c: Client }) {
  return (
    <div className="logo-tile" title={c.name}>
      <div style={{ display: "grid", gap: 6, justifyItems: "center" }}>
        <img src={c.logo.src} alt={c.name} width={c.logo.width} height={c.logo.height} loading="lazy" decoding="async" />
        {c.kind === "dealer" && <small style={{ fontSize: ".62rem", letterSpacing: ".16em", color: "#6B6F75", fontWeight: 600 }}>DEALERS</small>}
      </div>
    </div>
  );
}

function Row({ items, cls }: { items: Client[]; cls: string }) {
  return (
    <div className="mq-row"><div className={"marquee " + cls}>
      {items.map(c => <Tile key={c.name} c={c} />)}
      <div style={{ display: "contents" }} aria-hidden="true">{items.map(c => <Tile key={c.name + "2"} c={c} />)}</div>
    </div></div>
  );
}

/** Two marquee rows of client logos. The second copy of each row is for the seamless loop and hidden from screen readers. */
export function Clients({ content }: { content: Content }) {
  const list = content.clients;
  const a = list.filter((_, i) => i % 2 === 0), b = list.filter((_, i) => i % 2 === 1);
  return (
    <section className="light clients" id="clients">
      <div className="wrap">
        <p className="eyebrow rv">Our clients</p>
        <Split>Brands that ride <em>with Sisdial.</em></Split>
      </div>
      <div style={{ marginTop: 44 }}><Row items={a} cls="a" /></div>
      <Row items={b} cls="b" />
      <div className="wrap"><p className="dealer-note">Vehicle brands shown are campaigns for their local dealers.</p></div>
    </section>
  );
}
