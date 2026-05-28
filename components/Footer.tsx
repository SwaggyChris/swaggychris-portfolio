import Link from "next/link";
import { navItems, site } from "../data/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footerMain">
        <Link href="/" className="brand footerBrand">
          <img src="/swaggychris-logo-small.webp" alt="SwaggyChris logo" />
          <span>
            <strong>{site.name}</strong>
            <small>Official Portfolio</small>
          </span>
        </Link>

        <nav className="footerLinks" aria-label="Footer navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
        </nav>
      </div>

      <div className="footerBottom">
        <p>© {new Date().getFullYear()} SwaggyChris. All rights reserved.</p>
        <div className="developerCredit">
          <span>Developed by <strong>SwaggyChris</strong></span>
          <span className="creditDivider" />
          <span>Built with</span>
          <span className="nextBrand" aria-label="Next.js">
            <span className="nextMark">N</span>
            <strong>Next.js</strong>
          </span>
        </div>
      </div>
    </footer>
  );
}
