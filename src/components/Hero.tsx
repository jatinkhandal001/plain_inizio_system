import { useEffect, useState } from "react";
import { heroSlides } from "../content";
import { categories, type Category } from "../data";
import { Icon, Photo } from "../ui";

const SLIDE_MS = 7000;

function Hero({ onOpen }: { onOpen: (category: Category) => void }) {
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  // Only download slides that have been shown, plus the next one.
  const [loaded, setLoaded] = useState(() => new Set([0]));

  useEffect(() => {
    const preload = window.setTimeout(() => {
      setLoaded(current => new Set(current).add(slide).add((slide + 1) % heroSlides.length));
    }, 1500);
    return () => window.clearTimeout(preload);
  }, [slide]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setSlide(current => (current + 1) % heroSlides.length), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [playing, slide]);

  return (
    <>
      <section className="hero" aria-label="Introduction">
        <div className="hero-copy">
          <p className="eyebrow">Architectural aluminium · Glass · Interiors</p>
          <h1>Spaces shaped by <em>better systems.</em></h1>
          <p className="lead">Windows, doors, glass, partitions, kitchens and storage for homes and businesses across India, planned around your space.</p>
          <div className="actions">
            <a className="button primary" href="#solutions">Explore solutions <Icon name="arrow" /></a>
            <a className="button line" href="#enquiry">Discuss your project</a>
          </div>
        </div>
        <div className="hero-media">
          <div className="hero-slides">
            {heroSlides.map((s, i) => (loaded.has(i) || i === slide) && (
              <Photo
                key={s.image}
                name={s.image}
                alt={i === slide ? s.alt : ""}
                sizes="(max-width: 1000px) 100vw, 58vw"
                className={i === slide ? "slide active" : "slide"}
                eager
              />
            ))}
          </div>
          <div className={playing ? "hero-controls playing" : "hero-controls"}>
            {heroSlides.map((s, i) => (
              <button key={s.label} type="button" aria-pressed={i === slide} onClick={() => { setSlide(i); setPlaying(false); }}>
                <span className="dot-number">0{i + 1}</span><span className="dot-label">{s.label}</span>
              </button>
            ))}
            <button type="button" className="play" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause slideshow" : "Play slideshow"}>
              <Icon name={playing ? "pause" : "play"} size={16} />
            </button>
          </div>
        </div>
      </section>

      <nav className="families" aria-label="Product families">
        <ul className="wrap">
          {categories.map(c => (
            <li key={c.id}>
              <button type="button" onClick={() => onOpen(c)}>
                <span>{c.number}</span>{c.title}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

export default Hero;
