"use client";
import { useEffect, useRef } from "react";
import type { Content } from "@/content/types";
import { makeTruck, screenAds } from "@/lib/scene/truck";
import { reducedMotion } from "@/lib/scene/util";
import { whenNear } from "@/lib/scene/when-near";
import { skyline } from "@/lib/scene/skyline";
import { Split } from "@/components/Split";

const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function Phone({ content }: { content: Content }) {
  const scene = useRef<HTMLDivElement>(null), time = useRef<HTMLSpanElement>(null), gps = useRef<HTMLSpanElement>(null), clock = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    return whenNear(scene.current!, () => {
    scene.current!.insertAdjacentHTML("afterbegin", skyline(23) + '<div class="pv-road"></div>');
    const truck = makeTruck(scene.current!, screenAds(content.clients), { reduce: reducedMotion() });
    const t0 = Date.now();
    const tick = () => {
      const d = new Date(), z = (n: number) => String(n).padStart(2, "0");
      time.current!.textContent = `${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()} · ${z(d.getHours())}:${z(d.getMinutes())}:${z(d.getSeconds())}`;
      const sec = Math.floor((Date.now() - t0) / 1000);
      clock.current!.textContent = `${z(Math.floor(sec / 60))}:${z(sec % 60)}`;
      gps.current!.textContent = `${(17.7215 + Math.random() * 0.0004).toFixed(4)}° N, ${(83.315 + Math.random() * 0.0004).toFixed(4)}° E`;
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => { clearInterval(t); truck.destroy(); scene.current?.querySelectorAll(".skysvg,.pv-road").forEach(e => e.remove()); };
    });
  }, [content.clients]);
  return (
    <div className="phone-wrap"><div className="phone" role="img" aria-label="Example proof-of-play video, filmed sideways on a phone and stamped with date, time and GPS location">
      <div className="notch" />
      <div className="scene" ref={scene} />
      <div className="rec"><span className="dot"><i></i>REC · Proof of play</span><span className="clock" ref={clock}>00:00</span><span>VH-VSP-02</span></div>
      <div className="stamp"><b>●</b> <span ref={time}>Date · time</span> · GPS <span ref={gps}>17.7215° N, 83.3150° E</span> · RK Beach Rd, Vizag</div>
    </div></div>
  );
}

export function Proof({ content }: { content: Content }) {
  return (
    <section className="proof" id="proof">
      <div className="wrap grid">
        <div className="rv"><Phone content={content} /></div>
        <div>
          <p className="eyebrow rv">Daily proof of play</p>
          <Split>Booked in minutes. <em>Proven every day.</em></Split>
          <p className="lede rv" style={{ marginTop: 16 }}>Every day the driver records your ad running, inside the app. The video is stamped with date, time, GPS location and vehicle ID, and sent straight to you on the app and WhatsApp.</p>
          <div className="chips rv"><span>✓ Date &amp; time stamp</span><span>✓ GPS location</span><span>✓ Campaign report</span></div>
          <ol className="steps5 rv">
            <li><div><b>Pick a city</b><span>Tap a city on the map to see its vehicles.</span></div></li>
            <li><div><b>Choose vehicles</b><span>Each vehicle lists the areas it covers. Pick one or select all.</span></div></li>
            <li><div><b>Pick a package</b><span>Upload your ad or ask us to design it.</span></div></li>
            <li><div><b>Choose dates</b><span>Ready slots for shared ads, a calendar for Dedicated.</span></div></li>
            <li><div><b>Pay &amp; go live</b><span>Pay online or from your wallet. Your ad goes live that evening.</span></div></li>
          </ol>
        </div>
      </div>
    </section>
  );
}
