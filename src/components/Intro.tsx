/**
 * Entrance effect, first page view of a visit only: the Sisdial mark powers on like an LED screen,
 * the wordmark lights up letter by letter, then the screen opens like a curtain.
 * Pure CSS, so it needs no JavaScript bundle. The head script decides whether it plays (see INTRO_HEAD).
 */
export const INTRO_HEAD = `(function(d){var h=d.documentElement;h.classList.add('js');try{var s=sessionStorage;if(!s.getItem('sd-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){s.setItem('sd-intro','1');h.classList.add('intro-play');setTimeout(function(){h.classList.remove('intro-play')},2300)}}catch(e){}})(document)`;

/** Click or key press skips the intro. */
const SKIP = `(function(d){var h=d.documentElement;function k(){h.classList.add('intro-skip');setTimeout(function(){h.classList.remove('intro-play')},450)}d.addEventListener('pointerdown',k,{once:true});d.addEventListener('keydown',k,{once:true})})(document)`;

export function Intro() {
  const word = "SISDIAL";
  return (
    <>
      <div className="intro" aria-hidden="true">
        <div className="intro-panel top" /><div className="intro-panel bot" />
        <div className="intro-core">
          <div className="intro-glow" />
          <svg className="intro-mark" viewBox="0 0 100 112"><use href="#sisdial-mark" /></svg>
          <div className="intro-word">
            {word.split("").map((ch, i) => <span key={i} className={i < 3 ? "g" : undefined} style={{ animationDelay: `${0.55 + i * 0.07}s` }}>{ch}</span>)}
          </div>
          <div className="intro-sub">Moving billboards · Andhra Pradesh &amp; Telangana</div>
          <div className="intro-sweep" />
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: SKIP }} />
    </>
  );
}
