import type { MouseEvent } from "react";
import { categories, type Category } from "../data";
import { CONTACT_EMAIL, LEGAL_NAME } from "../EnquiryForm";
import { Brand, Icon } from "../ui";
import { links } from "./Header";

function Footer({ onOpen }: { onOpen: (category: Category) => void }) {
  const openFromFooter = (category: Category) => (event: MouseEvent) => {
    event.preventDefault();
    onOpen(category);
  };

  return (
    <footer className="footer">
      <div className="wrap footer-cols">
        <div className="footer-about">
          <Brand />
          <p>Architectural aluminium, glass applications and modular interiors, brought together as one product conversation for projects across India.</p>
          <a className="button line-light small" href="#enquiry">Start an enquiry <Icon name="arrow" size={16} /></a>
        </div>
        <nav aria-label="Solutions" className="footer-solutions">
          <h2>Solutions</h2>
          <ul>{categories.map(c => <li key={c.id}><a href="#solutions" onClick={openFromFooter(c)}>{c.title}</a></li>)}</ul>
        </nav>
        <nav aria-label="Explore">
          <h2>Explore</h2>
          <ul>{links.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
        </nav>
        <div>
          <h2>Contact</h2>
          <ul>
            <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
            <li>Project enquiries across India</li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>© {new Date().getFullYear()} {LEGAL_NAME}</span>
        <span>Photographs are third-party visual references, not INIZIO installations.</span>
      </div>
    </footer>
  );
}

export default Footer;
