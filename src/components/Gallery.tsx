import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { gallery } from "../content";
import { Dialog, Icon, Photo } from "../ui";
import Head from "./Head";

const ALL = "All";
const groups = [ALL, ...Array.from(new Set(gallery.map(g => g.group)))];
const SWIPE_PX = 50;

function Gallery() {
  const [group, setGroup] = useState(ALL);
  const [index, setIndex] = useState<number | null>(null);
  const touchStart = useRef(0);
  const visible = gallery.filter(g => group === ALL || g.group === group);
  const active = index === null ? null : visible[index];
  const move = (step: number) => setIndex(current => current === null ? current : (current + step + visible.length) % visible.length);

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  }

  function onTouchEnd(event: TouchEvent) {
    const distance = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(distance) > SWIPE_PX) move(distance > 0 ? -1 : 1);
  }

  return (
    <section id="gallery" className="section dark">
      <div className="wrap">
        <Head eyebrow="Design library" title="See the idea" accent="in context." text="Reference photographs to help you picture each product in a real space." />
        <div className="segments" role="group" aria-label="Filter gallery">
          {groups.map(g => <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(g)}>{g}</button>)}
        </div>
        <div className={group === ALL ? "mosaic featured" : "mosaic"}>
          {visible.map((item, i) => (
            <button key={item.name} type="button" className="shot" onClick={() => setIndex(i)}>
              <Photo name={item.image} alt="" sizes="(max-width: 700px) 50vw, (max-width: 1100px) 66vw, 640px" />
              <span><small>{item.group}</small>{item.name}</span>
            </button>
          ))}
        </div>
        <p className="note">Photographs are third-party design references, not INIZIO installations.</p>
      </div>
      {active && (
        <Dialog className="lightbox" label={active.name} onClose={() => setIndex(null)}>
          <figure onKeyDown={onKeyDown} onTouchStart={event => { touchStart.current = event.touches[0].clientX; }} onTouchEnd={onTouchEnd}>
            <Photo name={active.image} alt={active.name} eager />
            <figcaption>
              <span aria-live="polite"><small>{active.group} · {index! + 1} of {visible.length}</small>{active.name}</span>
              <span className="lightbox-buttons">
                <button type="button" className="square" onClick={() => move(-1)} aria-label="Previous photo"><Icon name="left" /></button>
                <button type="button" className="square" onClick={() => move(1)} aria-label="Next photo"><Icon name="right" /></button>
                <button type="button" className="square" onClick={() => setIndex(null)} aria-label="Close photo"><Icon name="close" /></button>
              </span>
            </figcaption>
          </figure>
        </Dialog>
      )}
    </section>
  );
}

export default Gallery;
