import { useEffect, useState } from "react";
import { CONTACT_EMAIL } from "../EnquiryForm";
import { Brand, Icon } from "../ui";

export const links = [
  ["#about", "About"],
  ["#solutions", "Solutions"],
  ["#guide", "Guide"],
  ["#gallery", "Gallery"],
  ["#process", "Process"],
  ["#questions", "FAQ"]
];

// Matches the breakpoint in styles.css where the menu button replaces the links.
const DESKTOP = "(min-width: 1001px)";

// The last listed section whose top has passed the upper third of the screen.
function useActiveSection() {
  const [active, setActive] = useState("");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight / 3;
      let current = "";
      for (const [href] of [...links, ["#enquiry"]]) {
        const section = document.getElementById(href.slice(1));
        if (section && section.getBoundingClientRect().top <= line) current = href;
      }
      setActive(current);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return active;
}

function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const close = () => setOpen(false);

  // While the menu is open: lock the page behind it and keep keyboard focus out of it.
  useEffect(() => {
    if (!open) return;
    const behind = document.querySelectorAll<HTMLElement>("main, footer, .to-top");
    const desktop = window.matchMedia(DESKTOP);
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      document.querySelector<HTMLElement>(".menu-toggle")?.focus();
    };
    const onResize = () => { if (desktop.matches) close(); };

    behind.forEach(element => { element.inert = true; });
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      behind.forEach(element => { element.inert = false; });
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  // Release the page before the browser follows a menu link, or it cannot scroll to it.
  function followLink() {
    document.body.style.overflow = "";
    document.querySelectorAll<HTMLElement>("main, footer").forEach(element => { element.inert = false; });
    close();
  }

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span><Icon name="pin" size={14} /> Project enquiries across India</span>
          <a href={`mailto:${CONTACT_EMAIL}`}><Icon name="mail" size={14} /> {CONTACT_EMAIL}</a>
        </div>
      </div>
      <header className={open ? "header menu-open" : "header"}>
        <div className="wrap">
          <Brand />
          <nav id="main-nav" aria-label="Main">
            {links.map(([href, label]) => (
              <a key={href} href={href} aria-current={active === href ? "true" : undefined} onClick={followLink}>{label}</a>
            ))}
            <a className="nav-mail" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </nav>
          <div className="header-actions">
            <a className="button solid small" href="#enquiry" onClick={followLink}>Get a quote</a>
            <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-nav" aria-label="Menu" onClick={() => setOpen(!open)}>
              <Icon name={open ? "close" : "menu"} size={24} />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
