"use client";
import { useEffect, useRef } from "react";
import { withMotion } from "@/lib/motion";
import type { Content } from "@/content/types";
import { skyline } from "@/lib/scene/skyline";
import { makeTruck, screenAds } from "@/lib/scene/truck";
import { reducedMotion } from "@/lib/scene/util";
import { whenNear } from "@/lib/scene/when-near";


const ss = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export function DayToNight({ content }: { content: Content }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const sec = ref.current!;
    return whenNear(sec, () => withMotion(({ gsap }) => {
    const q = (s: string) => sec.querySelector<HTMLElement>(s)!;
    const reduce = reducedMotion();
    const city = q("#d2nCity");
    city.innerHTML = skyline(19);
    const truck = makeTruck(q("#d2nTruck"), screenAds(content.clients), { lights: false, on: false, banner: true, reduce });
    truck.el.classList.add("parked");
    const ban = truck.el.querySelector<HTMLElement>(".banner")!; ban.style.opacity = "1";
    const steps = [...sec.querySelectorAll<HTMLElement>(".step")], bars = [...sec.querySelectorAll<HTMLElement>(".progress b")];
    const nightSky = q(".sky.night"), sun = q(".sun"), moon = q(".moon"), ground = q(".ground"), clock = q("#clock");
    const lerp = (a: string, b: string, t: number) => gsap.utils.interpolate(a, b, t);
    let cur = -1, night: boolean | null = null;
    function render(p: number) {
      const n = ss(0.3, 0.55, p);
      nightSky.style.opacity = String(n);
      sun.style.transform = `translateY(${ss(0, 0.5, p) * 70}vh)`;
      sun.style.opacity = String(1 - ss(0.3, 0.48, p));
      moon.style.transform = `translateY(${-ss(0.38, 0.7, p) * 92}vh)`;
      city.style.setProperty("--bb", lerp("#BCC6CC", "#151B25", n));
      city.style.setProperty("--bf", lerp("#A3AEB6", "#0E1219", n));
      city.style.setProperty("--wo", String(ss(0.38, 0.6, p) * 0.85));
      ground.style.background = lerp("#8E959C", "#22262C", n);
      ban.style.opacity = String(1 - ss(0.38, 0.44, p));
      const h = p < 0.44 ? 9 + (p / 0.44) * 9 : 18 + ((p - 0.44) / 0.56) * 4, hh = Math.floor(h), mm = Math.floor(((h - hh) * 60) / 5) * 5;
      clock.textContent = `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
      const isNight = p >= 0.44;
      if (isNight !== night) {
        night = isNight; sec.classList.toggle("is-night", isNight);
        truck.el.classList.toggle("lights", isNight);
        if (isNight) { truck.el.classList.add("on"); truck.start(); } else truck.off();
      }
      if (isNight) truck.setMode(p > 0.72 ? "solo" : "multi");
      const idx = p < 0.4 ? 0 : p < 0.72 ? 1 : 2;
      if (idx !== cur) {
        if (cur >= 0) gsap.to(steps[cur], { opacity: 0, y: -24, duration: 0.4 });
        gsap.fromTo(steps[idx], { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" });
        cur = idx;
      }
      bars.forEach((b, i) => (b.style.transform = `scaleX(${Math.min(1, Math.max(0, (p - i / 3) * 3))})`));
    }
    // Plays on its own like a short film (no scroll pinning): day, evening Multi-Ads, Dedicated, then fade and loop.
    const LEN = 18, STEPS = [0, 0.5, 0.8];
    const state = { p: 0 };
    const fade = q(".d2n-fade");
    const tl = gsap.timeline({ repeat: -1, paused: true })
      .to(state, { p: 1, duration: LEN, ease: "none", onUpdate: () => render(state.p) })
      .to(fade, { opacity: 1, duration: 0.6 }, "+=1.2")
      .call(() => { state.p = 0; render(0); })
      .to(fade, { opacity: 0, duration: 0.6 });
    render(0);
    let wanted = !reduce; // the visitor's play/pause choice
    const btn = q(".d2n-play");
    const sync = (visible: boolean) => {
      const run = wanted && visible;
      if (run) tl.play(); else tl.pause();
      btn.setAttribute("aria-pressed", String(!wanted));
      btn.setAttribute("aria-label", wanted ? "Pause animation" : "Play animation");
      sec.classList.toggle("paused", !wanted);
      sec.classList.toggle("rolling", run);
      truck.el.classList.toggle("parked", !run);
    };
    let inView = false;
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(inView); }, { threshold: 0.35 });
    io.observe(sec);
    const onBtn = () => { wanted = !wanted; sync(inView); };
    btn.addEventListener("click", onBtn);
    const jumps = [...sec.querySelectorAll<HTMLButtonElement>(".progress button")];
    const onJump = (i: number) => () => { const t = STEPS[i] * LEN; tl.seek(t); state.p = STEPS[i]; render(state.p); };
    const handlers = jumps.map((j, i) => { const h = onJump(i); j.addEventListener("click", h); return h; });
    return () => { io.disconnect(); tl.kill(); btn.removeEventListener("click", onBtn); jumps.forEach((j, i) => j.removeEventListener("click", handlers[i])); truck.destroy(); };
    }), "200px");
  }, [content.clients]);

  return (
    <section className="d2n" id="how" aria-label="How a Sisdial vehicle works through the day" ref={ref}>
      <div className="stage">
        <div className="sky day" /><div className="sky night" />
        <div className="sun" /><div className="moon" />
        <div className="d2n-city" id="d2nCity" aria-hidden="true" />
        <div className="ground" />
        <div className="steps">
          <div className="step"><p className="eyebrow">9 AM · Daytime</p><h2>Static Banner, 3 hours a day.</h2><p>A removable 3 ft × 5 ft printed banner on three sides of the vehicle, for 3 hours at times you choose: 9 AM to 12 PM or 10 AM to 1 PM. Booked for 25 days.</p></div>
          <div className="step"><p className="eyebrow">5 PM · 3D display on</p><h2>Multi-Ads light up the evening.</h2><p>The banner comes off and the 3D display runs until 10 PM (4:30 to 9:30 PM in Tier 3 and 4 cities). Up to 10 brands share it; each 30-second ad plays 60 times an evening.</p></div>
          <div className="step"><p className="eyebrow">Any evening</p><h2>Or go <em>Dedicated.</em></h2><p>Only your ad on the 3D display, for a run of days or a single day for a birthday, anniversary or promotion.</p></div>
        </div>
        <div className="clock" aria-hidden="true"><small>Vehicle time</small><span id="clock">09:00</span></div>
        <div className="truck-holder" id="d2nTruck" aria-hidden="true" />
        <div className="d2n-fade" aria-hidden="true" />
        <div className="d2n-ctl">
          <div className="progress">
            {["Daytime banner", "Evening Multi-Ads", "Dedicated"].map(l => <button key={l} type="button" aria-label={`Show ${l}`}><i><b /></i></button>)}
          </div>
          <button type="button" className="d2n-play" aria-label="Pause animation" aria-pressed="false"><span aria-hidden="true" /></button>
        </div>
      </div>
    </section>
  );
}
