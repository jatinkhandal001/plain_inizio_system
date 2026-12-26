import { useState } from "react";
import { finishes, glassTypes, kitchenLayouts, openings } from "../content";
import { LayoutDiagram, OpeningDiagram } from "../ui";
import Head from "./Head";

const guideTabs = ["Glass types", "Window openings", "Kitchen layouts", "Frame finishes"];

function Guide() {
  const [tab, setTab] = useState(0);

  return (
    <section id="guide" className="section tinted">
      <div className="wrap">
        <Head eyebrow="Selection guide" title="Understand the choices" accent="before you choose." text="A quick reference to the glass, opening styles, layouts and finishes that come up in most project conversations." />
        <div className="segments guide-tabs" role="group" aria-label="Guide topic">
          {guideTabs.map((name, i) => <button key={name} type="button" aria-pressed={tab === i} onClick={() => setTab(i)}>{name}</button>)}
        </div>
        {tab === 0 && (
          <ul className="tiles">
            {glassTypes.map(g => <li key={g.name}><h3>{g.name}</h3><p>{g.text}</p><p className="used"><span>Used for</span>{g.use}</p></li>)}
          </ul>
        )}
        {tab === 1 && (
          <ul className="tiles">
            {openings.map(o => <li key={o.kind}><OpeningDiagram kind={o.kind} /><h3>{o.name}</h3><p>{o.text}</p></li>)}
          </ul>
        )}
        {tab === 2 && (
          <ul className="tiles">
            {kitchenLayouts.map(k => <li key={k.kind}><LayoutDiagram kind={k.kind} /><h3>{k.name}</h3><p>{k.text}</p></li>)}
          </ul>
        )}
        {tab === 3 && (
          <>
            <ul className="tiles swatches">
              {finishes.map(f => <li key={f.name}><span className="swatch" style={{ background: f.swatch }} /><h3>{f.name}</h3></li>)}
            </ul>
            <p className="note">Colours on screen are indicative. Powder-coated, anodised and wood-effect availability depends on the system; confirm with a physical sample.</p>
          </>
        )}
      </div>
    </section>
  );
}

export default Guide;
