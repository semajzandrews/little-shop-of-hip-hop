import Reveal from "./Reveal";

export default function Story() {
  return (
    <section id="boogie" className="story">
      <div className="story-grid">
        <Reveal className="story-photo">
          <div className="story-photo-inner">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/owner-boogie.jpg"
              alt='Ron "Boogie" Brown outside Little Shop of Hip-Hop, next to the hand-painted storefront sign'
              width={1200}
              height={600}
              loading="lazy"
            />
            <span className="story-stamp mono">The man on the Ave</span>
          </div>
        </Reveal>

        <div className="story-copy">
          <Reveal as="span" className="mono accent">
            Owned by Ron &quot;Boogie&quot; Brown
          </Reveal>
          <Reveal>
            <h2>
              One man, a lifetime
              <br />
              in the <span className="accent">culture.</span>
            </h2>
          </Reveal>
          <Reveal as="div" delay={80} className="story-body">
            <p>
              Boogie is a hip-hop lifer. Before the shop he was in it as an
              artist, and he never stopped studying the records, the labels, the
              fits, all of it. People around here call him a walking hip-hop
              encyclopedia, and they are not wrong.
            </p>
            <p>
              Little Shop of Hip-Hop is what happened when he put all of that into
              a storefront. He picks the pieces himself. Nothing on the rack is
              there by accident, and if you want to know the story behind any of
              it, just ask. He has got time for that.
            </p>
          </Reveal>
          <Reveal as="div" delay={140} className="story-quote">
            <p>
              &ldquo;A hip-hop shop in the heart of South Orange.&rdquo;
            </p>
            <span className="mono">That is the whole pitch. And the whole truth.</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
