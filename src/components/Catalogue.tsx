import { useState } from "react";
import { divisions } from "../content";
import { categories, type Category } from "../data";
import { Icon, Photo } from "../ui";
import Head from "./Head";

export const ALL = "All";

const filters = [ALL, ...divisions.map(d => d.name)].map(name => ({
  name,
  count: categories.filter(c => name === ALL || c.division === name).length
}));

type Props = {
  division: string;
  onDivision: (value: string) => void;
  onOpen: (category: Category) => void;
  onEnquire: (title: string) => void;
};

function Catalogue({ division, onDivision, onOpen, onEnquire }: Props) {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const visible = categories.filter(c =>
    (division === ALL || c.division === division) &&
    (!term || [c.title, c.description, ...c.options].join(" ").toLowerCase().includes(term))
  );
  // The full range leads with two large families; filtered results use an even grid.
  const layout = division === ALL && !term ? "lead" : "even";

  return (
    <section id="solutions" className="section">
      <div className="wrap">
        <Head eyebrow="The product range" title="Explore the" accent="solutions." text="Start with the space you are planning. Open any family to see its options, typical applications and what to discuss before specifying." />
        <div className="tools">
          <div className="segments" role="group" aria-label="Filter by division">
            {filters.map(f => (
              <button key={f.name} type="button" aria-pressed={division === f.name} onClick={() => onDivision(f.name)}>
                {f.name}<small>{f.count}</small>
              </button>
            ))}
          </div>
          <div className="search">
            <Icon name="search" />
            <label className="sr" htmlFor="product-search">Search products</label>
            <input id="product-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search windows, wardrobes, glass…" />
            {query && <button type="button" onClick={() => { setQuery(""); document.getElementById("product-search")?.focus(); }} aria-label="Clear search"><Icon name="close" size={16} /></button>}
          </div>
        </div>
        <p className="sr" role="status">{visible.length} product families shown</p>
        <div className="cards" data-layout={layout} data-count={visible.length}>
          {visible.map(c => {
            const matches = term ? c.options.filter(o => o.toLowerCase().includes(term)) : [];
            const listed = matches.length ? matches.slice(0, 4) : c.options.slice(0, 3);
            const rest = (matches.length || c.options.length) - listed.length;

            return (
              <article key={c.id} className="card">
                {/* Pointer shortcut only; keyboard and screen readers use "View details". */}
                <button type="button" className="card-photo" onClick={() => onOpen(c)} tabIndex={-1} aria-hidden="true">
                  <Photo name={c.image} alt={c.imageAlt} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 640px" />
                </button>
                <div className="card-body">
                  <p className="meta"><span><b>{c.number}</b>{c.division}</span><span>{c.options.length} options</span></p>
                  <h3>{c.title}</h3>
                  <p>{c.short}</p>
                  <p className="card-options">
                    {matches.length > 0 && <strong>Matches: </strong>}
                    {listed.join(" · ")}{rest > 0 && <span> +{rest} more</span>}
                  </p>
                  <div className="card-actions">
                    <button type="button" className="text-link" onClick={() => onOpen(c)}>View details<span className="sr"> of {c.title}</span> <Icon name="arrow" size={16} /></button>
                    <button type="button" className="text-link quiet" onClick={() => onEnquire(c.title)}>Enquire<span className="sr"> about {c.title}</span></button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        {visible.length === 0 && (
          <p className="empty">
            No matching options. <button type="button" className="text-link" onClick={() => { setQuery(""); onDivision(ALL); }}>Show all families</button>
          </p>
        )}
      </div>
    </section>
  );
}

export default Catalogue;
