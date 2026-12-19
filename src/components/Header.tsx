"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Brand } from "./Sprite";
import { NAV } from "./nav";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(scrollY > 40);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);
  const close = () => setOpen(false);
  return (
    <>
      <header className={"nav" + (scrolled ? " scrolled" : "")} id="nav">
        <div className="wrap">
          <Link href="/" className="brand" aria-label="SISDIAL Group, home" onClick={close}><Brand /></Link>
          <ul>
            {NAV.map(n => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}
          </ul>
          <Link href="/#estimate" className="btn btn-green nav-cta">Book an ad <span className="arr">→</span></Link>
          <button className="menu-btn" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mm" onClick={() => setOpen(o => !o)}><i></i><i></i></button>
        </div>
      </header>
      <nav className={"mobile-menu" + (open ? " open" : "")} id="mm" aria-label="Mobile" inert={!open}>
        {NAV.map(n => <Link key={n.href} href={n.href} onClick={close}>{n.label}</Link>)}
        <Link href="/#estimate" onClick={close} className="btn btn-green" style={{ fontFamily: "var(--sans)", fontSize: "1rem", marginTop: 18, justifyContent: "center", border: 0 }}>Book an ad →</Link>
      </nav>
    </>
  );
}
