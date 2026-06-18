import Reveal from "./Reveal";

const CARRIES = [
  { k: "Tees + tops", v: "Graphic tees, button-ups and the house Little Shop pieces." },
  { k: "Hoodies + outerwear", v: "Heavyweight hoodies, jackets and layers for the cold months." },
  { k: "Bottoms", v: "Denim, cargos, joggers and the baggy fits that never left." },
  { k: "Fitteds + accessories", v: "Caps, chains and the little things that finish a fit." },
];

export default function Inside() {
  return (
    <section id="inside" className="inside">
      <div className="inside-head">
        <Reveal as="span" className="mono accent">
          Inside the shop
        </Reveal>
        <Reveal>
          <h2>More than a clothing store.</h2>
        </Reveal>
        <Reveal as="p" className="inside-lead" delay={60}>
          Wu-Tang on the wall, the right record probably playing, and a rack that
          covers the men&apos;s and women&apos;s side both. It is a little shop with a
          lot of soul.
        </Reveal>
      </div>

      <div className="inside-grid">
        <Reveal className="inside-photo big">
          <div className="ip-inner">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/interior-wutang.jpg"
              alt="Hand-painted Wu-Tang mural inside Little Shop of Hip-Hop"
              width={1200}
              height={900}
              loading="lazy"
            />
            <span className="ip-cap mono">On the wall</span>
          </div>
        </Reveal>

        <Reveal className="inside-photo" delay={80}>
          <div className="ip-inner">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/inside-shelf.jpg"
              alt="Folded tees, knitwear and sneakers lined up on the shop shelves"
              width={900}
              height={1200}
              loading="lazy"
            />
            <span className="ip-cap mono">On the shelf</span>
          </div>
        </Reveal>

        <Reveal as="div" className="carries" delay={120}>
          <ul>
            {CARRIES.map((c) => (
              <li key={c.k}>
                <span className="carry-k">{c.k}</span>
                <span className="carry-v">{c.v}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
