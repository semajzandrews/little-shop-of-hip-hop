"use client";

import { SHOP } from "./data";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="mono hero-kick">
            Est. South Orange <span className="dim">·</span> 111 S Orange Ave
          </p>

          <h1 className="hero-h1">
            Dressed
            <br />
            like you
            <br />
            <span className="neon">mean it.</span>
          </h1>

          <p className="hero-sub">
            A hip-hop shop in the heart of South Orange. Men&apos;s and
            women&apos;s, hand-picked by somebody who actually lived the culture.
            Walk in off the Avenue and find your fit.
          </p>

          <div className="hero-actions">
            <a href="#rack" className="btn-accent">
              Flip the rack
            </a>
            <a href={SHOP.phoneHref} className="btn-ghost">
              {SHOP.phone}
            </a>
          </div>

          <p className="mono hero-meta">
            Open late, six days <span className="dim">/</span> walk-ins welcome{" "}
            <span className="dim">/</span> cards accepted
          </p>
        </div>

        <div className="hero-frame">
          <div className="hero-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero-avenue.jpg"
              alt="Customer in a black graphic tee and bucket hat walking down the avenue in South Orange"
              width={1500}
              height={1000}
              fetchPriority="high"
            />
            <span className="hangtag">
              <span className="mono">In the heart of S.O.</span>
              <span className="tag-name">Walk in off the Avenue</span>
            </span>
          </div>
        </div>
      </div>

      <a href="#rack" className="hero-scroll mono" aria-hidden="true">
        Scroll <span className="arrow">↓</span>
      </a>
    </section>
  );
}
