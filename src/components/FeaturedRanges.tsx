import { useState, type KeyboardEvent } from "react";
import { features } from "../content";
import { categories, type Category } from "../data";
import { Icon, Photo } from "../ui";

function FeaturedRanges({ onOpen }: { onOpen: (category: Category) => void }) {
  const [selected, setSelected] = useState(0);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = { ArrowRight: 1, ArrowLeft: -1, Home: -selected, End: features.length - 1 - selected }[event.key];
    if (step === undefined) return;
    event.preventDefault();
    const next = (selected + step + features.length) % features.length;
    setSelected(next);
    document.getElementById(`range-tab-${next}`)?.focus();
  }

  return (
    <section className="section tinted" aria-label="Featured ranges">
      <div className="wrap">
        <div className="tabs" role="tablist" aria-label="Featured ranges" onKeyDown={onKeyDown}>
          {features.map((f, i) => (
            <button key={f.categoryId} id={`range-tab-${i}`} type="button" role="tab" aria-selected={selected === i} aria-controls={`range-panel-${i}`} tabIndex={selected === i ? 0 : -1} onClick={() => setSelected(i)}>
              {f.eyebrow}
            </button>
          ))}
        </div>
        {features.map((f, i) => (
          <div key={f.categoryId} id={`range-panel-${i}`} className="feature" role="tabpanel" aria-labelledby={`range-tab-${i}`} hidden={selected !== i}>
            <div className="feature-media">
              <Photo name={f.image} alt="" sizes="(max-width: 1000px) 100vw, 720px" />
              <Photo name={f.inset} alt="" sizes="(max-width: 1000px) 40vw, 280px" className="inset" />
            </div>
            <div className="feature-copy">
              <h2>{f.title}</h2>
              <p>{f.text}</p>
              <ul className="ticks">{f.points.map(p => <li key={p}>{p}</li>)}</ul>
              <button type="button" className="text-link" onClick={() => onOpen(categories.find(c => c.id === f.categoryId)!)}>See all options <Icon name="arrow" size={16} /></button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedRanges;
