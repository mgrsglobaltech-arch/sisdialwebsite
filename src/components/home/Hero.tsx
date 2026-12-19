"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { withMotion } from "@/lib/motion";
import type { Content } from "@/content/types";
import { bokeh, lamps, skyline, trails } from "@/lib/scene/skyline";
import { makeTruck, screenAds, truckHTML } from "@/lib/scene/truck";
import { finePointer, reducedMotion } from "@/lib/scene/util";

export function Hero({ content }: { content: Content }) {
  const ref = useRef<HTMLElement>(null);
  const { stats } = content.settings;
  useEffect(() => {
    const sec = ref.current!;
    const q = <T extends Element = HTMLElement>(s: string) => sec.querySelector<T>(s)!;
    const reduce = reducedMotion();
    q("#skyline").innerHTML = skyline(7);
    q("#bokeh").innerHTML = bokeh(11);
    q("#lamps .track").innerHTML = lamps(innerWidth);
    q("#trails").innerHTML = trails(3);
    const truck = makeTruck(q("#heroTruck"), screenAds(content.clients), { reduce });
    // Motion loads after first paint. The truck waits off-screen (CSS) and drives in; text is already in place.
    const stop = withMotion(({ gsap }) => {
      const ctx = gsap.context(() => {
        gsap.set(".bigword", { xPercent: -50, yPercent: -50 });
        gsap.set("#heroTruck", { xPercent: -50, x: 0 });
        if (reduce) return;
        // Scroll tweens first, so they record the resting position rather than the intro start.
        const st = { trigger: sec, start: "top top", end: "bottom top", scrub: true };
        gsap.to(".bigword", { x: () => -innerWidth * 0.25, ease: "none", scrollTrigger: st });
        gsap.to("#heroTruck", { x: () => innerWidth * 0.35, ease: "none", scrollTrigger: st });
        gsap.to(".hero-copy", { y: -80, opacity: 0.2, ease: "none", scrollTrigger: st });
        // When the entrance effect is playing, the truck drives in as the curtain opens.
        const wait = document.documentElement.classList.contains("intro-play") ? Math.max(0, 1.5 - performance.now() / 1000) : 0;
        gsap.from("#heroTruck", { x: () => -innerWidth * 1.1, duration: 2.2, delay: wait, ease: "power3.out" });
      }, sec);
      let move: ((e: PointerEvent) => void) | null = null;
      if (!reduce && finePointer()) {
        const layers = ([[".stars", 6], ["#skyline .gb", 10], ["#skyline .gf", 18], ["#bokeh", 28], ["#lamps", 22]] as const)
          .map(([s, k]) => [sec.querySelector(s), k] as const).filter(([e]) => e)
          .map(([e, k]) => [gsap.quickTo(e, "x", { duration: 1.2, ease: "power3.out" }), gsap.quickTo(e, "y", { duration: 1.2, ease: "power3.out" }), k] as const);
        move = e => {
          const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
          layers.forEach(([qx, qy, k]) => { qx(-x * k); qy(-y * k * 0.5); });
        };
        sec.addEventListener("pointermove", move);
      }
      return () => { ctx.revert(); if (move) sec.removeEventListener("pointermove", move); };
    });
    return () => { stop(); truck.destroy(); };
  }, [content.clients]);

  return (
    <section className="hero" id="top" ref={ref}>
      <div className="stars" />
      <div className="skyline" id="skyline" />
      <div className="bokeh" id="bokeh" aria-hidden="true" />
      <div className="haze" aria-hidden="true" />
      <div className="bigword" aria-hidden="true">ON THE MOVE</div>
      <div className="hero-copy wrap">
        <span className="badge"><i></i>LED hologram vehicles &amp; 3D hologram backpacks · Andhra Pradesh &amp; Telangana</span>
        <h1><span className="line"><span>Your ad,</span></span> <span className="line"><span><em>on the move.</em></span></span></h1>
        <p className="lede">Book LED hologram ad vehicles by city and zone. Pick your dates, pay online, and get daily GPS video proof that your ad ran.</p>
        <div className="ctas">
          <Link href="#estimate" className="btn btn-green">Plan a campaign <span className="arr">→</span></Link>
          <Link href="/franchise" className="btn btn-ghost">Own a vehicle franchise</Link>
        </div>
      </div>
      <div className="road" aria-hidden="true"><div className="lane" /><div id="trails" /></div>
      <div className="lamps" id="lamps" aria-hidden="true"><div className="track" /></div>
      {/* The stage fills the space under the buttons, so the truck is sized to fit there and never covers them. */}
      <div className="hero-stage"><div className="hero-truck" id="heroTruck" aria-hidden="true" dangerouslySetInnerHTML={{ __html: truckHTML("hero", screenAds(content.clients)) }} /></div>
      <div className="wet" aria-hidden="true" />
      <div className="hero-stats">
        <div className="stat"><b data-count={stats.vehicles} data-dur="1.6">{stats.vehicles}</b><span>vehicles live now</span></div>
        <div className="stat"><b data-count={stats.cities}>{stats.cities}</b><span>cities live</span></div>
        <div className="stat"><b data-count={stats.arriving} data-prefix="+">+{stats.arriving}</b><span>{stats.arrivingLabel}</span></div>
      </div>
      <div className="scroll-hint" aria-hidden="true">SCROLL</div>
    </section>
  );
}
