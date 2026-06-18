import { SHOP } from "./data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <a href="#top" className="wordmark big">
          <span className="wm-1">LITTLE SHOP</span>
          <span className="wm-2">
            of <span className="wm-dot" /> HIP-HOP
          </span>
        </a>
        <p className="footer-tag">
          A hip-hop shop in the heart of South Orange.
        </p>
      </div>

      <div className="footer-rows">
        <div>
          <p className="mono dim">Find us</p>
          <p>{SHOP.addressLine}</p>
          <p>{SHOP.cityLine}</p>
        </div>
        <div>
          <p className="mono dim">Reach us</p>
          <a href={SHOP.phoneHref}>{SHOP.phone}</a>
          <p>Walk-ins welcome</p>
        </div>
        <div>
          <p className="mono dim">Follow</p>
          <a href={SHOP.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href={SHOP.facebook} target="_blank" rel="noopener noreferrer">
            Facebook
          </a>
        </div>
      </div>

      <div className="footer-base">
        <span className="mono">
          © {SHOP.name} · {SHOP.cityLine}
        </span>
        <span className="mono dim">Cards accepted · Open late, six days</span>
      </div>
    </footer>
  );
}
