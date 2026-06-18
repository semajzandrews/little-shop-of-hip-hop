"use client";

import { useEffect, useRef, useState } from "react";
import { LOOKS } from "./data";

/* THE SIGNATURE · The Rack Reel.
   SSR + mobile + no-JS + reduced-motion: a native horizontal scroll-snap rack
   you swipe through (always visible). Desktop with motion: the section pins and
   the rack slides horizontally as you scroll, like flipping through a clothing
   rack. Each look carries a magenta hang-tag. */
export default function RackReel() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const decide = () => {
      const ok =
        window.innerWidth >= 900 &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches;
      setPinned(ok);
    };
    decide();
    window.addEventListener("resize", decide);
    return () => window.removeEventListener("resize", decide);
  }, []);

  useEffect(() => {
    if (!pinned) {
      if (trackRef.current) trackRef.current.style.transform = "";
      return;
    }
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    // size the pinned scroll distance to the horizontal overflow
    const sync = () => {
      const overflow = Math.max(0, track.scrollWidth - window.innerWidth);
      wrap.style.height = `${overflow + window.innerHeight}px`;
      return overflow;
    };
    let overflow = sync();

    // Set the transform synchronously on scroll. Lenis already drives scroll on
    // its own rAF cadence, so an extra rAF here only adds a frame of lag and
    // breaks in throttled/hidden tabs. Writing a transform is compositor-cheap.
    const onScroll = () => {
      const rect = wrap.getBoundingClientRect();
      const total = wrap.offsetHeight - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      track.style.transform = `translate3d(${-p * overflow}px,0,0)`;
    };
    const onResize = () => {
      overflow = sync();
      onScroll();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      wrap.style.height = "";
    };
  }, [pinned]);

  return (
    <section id="rack" className={`rack ${pinned ? "is-pinned" : "is-swipe"}`}>
      <div className="rack-head">
        <p className="mono accent">The Rack / Lookbook</p>
        <h2>
          Flip through<span className="accent">.</span>
        </h2>
        <p className="rack-note">
          A taste of what hangs on the Avenue. Swipe the rack, then come pull the
          real thing off the hanger.
        </p>
      </div>

      <div ref={wrapRef} className="rack-wrap">
        <div className="rack-stage">
          <div ref={trackRef} className="rack-track">
            {LOOKS.map((look) => (
              <article className="look" key={look.n}>
                <div className="look-photo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {/* eager: in the pinned horizontal track these start off the
                      right edge, and lazy-load would flash blank on reveal */}
                  <img src={look.img} alt={look.alt} width={1000} height={1500} />

                  <span className="look-tag">
                    <span className="mono">Look {look.n}</span>
                  </span>
                </div>
                <div className="look-meta">
                  <h3>{look.name}</h3>
                  <p>{look.line}</p>
                </div>
              </article>
            ))}

            <article className="look look-cta">
              <div className="look-cta-inner">
                <p className="mono accent">End of the rack</p>
                <h3>The rest is in the shop.</h3>
                <p>
                  New pieces land all the time. The only way to see the whole
                  rack is to walk in.
                </p>
                <a href="#visit" className="btn-accent">
                  Find the shop
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
