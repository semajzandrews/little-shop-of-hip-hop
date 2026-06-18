import Reveal from "./Reveal";
import { SHOP, HOURS } from "./data";

export default function Visit() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    SHOP.mapsQuery
  )}&output=embed`;

  return (
    <section id="visit" className="visit">
      <div className="visit-grid">
        <div className="visit-copy">
          <Reveal as="span" className="mono accent">
            Come through
          </Reveal>
          <Reveal>
            <h2>
              On the Avenue,
              <br />
              open late.
            </h2>
          </Reveal>

          <Reveal as="div" className="visit-block" delay={60}>
            <p className="vb-label mono">Where</p>
            <p className="vb-big">{SHOP.addressLine}</p>
            <p className="vb-sub">{SHOP.cityLine}</p>
          </Reveal>

          <Reveal as="div" className="visit-block" delay={100}>
            <p className="vb-label mono">Hours</p>
            <ul className="hours">
              {HOURS.map((h) => (
                <li key={h.d} className={h.h === "Closed" ? "closed" : ""}>
                  <span>{h.d}</span>
                  <span className="dotrow" />
                  <span>{h.h}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="div" className="visit-actions" delay={140}>
            <a href={SHOP.phoneHref} className="btn-accent">
              Call {SHOP.phone}
            </a>
            <div className="socials">
              <a href={SHOP.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
              <a href={SHOP.facebook} target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
            </div>
            <p className="mono pay-note">Walk-ins welcome · Cards accepted</p>
          </Reveal>
        </div>

        <Reveal className="visit-map">
          <iframe
            title="Map to Little Shop of Hip-Hop, 111 South Orange Ave"
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </Reveal>
      </div>
    </section>
  );
}
