// The mostly static home page sections, in the order they appear.
import { about, checklist, divisions, pillars, spaces } from "../content";
import { categories, faqs, workflow, type Category } from "../data";
import { CONTACT_EMAIL, LEGAL_NAME } from "../EnquiryForm";
import { Icon, Photo } from "../ui";
import Head from "./Head";

const figures = [
  [categories.length, "Product families"],
  [categories.reduce((total, c) => total + c.options.length, 0), "Configurations and options"],
  [divisions.length, "Specialist divisions"],
  [workflow.length, "Clear steps to a proposal"]
];

export function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <div className="intro reveal">
          <p className="eyebrow">One partner for connected spaces</p>
          <div>
            <h2>From the building envelope to <em>the inside of every room.</em></h2>
            <div className="intro-cols">
              <div>
                <p>INIZIO Sales &amp; Solutions brings architectural aluminium, glass applications and modular interior options into one considered conversation. Browse by category, understand the possibilities and share your requirement for a project-specific discussion.</p>
                <a className="button solid" href="#enquiry">Talk about your project <Icon name="arrow" /></a>
              </div>
              <ul className="ticks">
                <li>For homeowners, architects, builders, interior designers and businesses</li>
                <li>Exterior openings and interior fit-out considered together</li>
                <li>Quotations based on your confirmed requirement</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="intro-media">
          {about.map((item, i) => (
            <figure key={item.image} className="reveal">
              <Photo name={item.image} alt={item.alt} sizes={i === 0 ? "(max-width: 700px) 100vw, 740px" : "(max-width: 700px) 100vw, 520px"} />
              <figcaption>{item.caption}<span>Reference photograph</span></figcaption>
            </figure>
          ))}
        </div>
        <dl className="figures">
          {figures.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}

export function Divisions({ onSelect }: { onSelect: (name: string) => void }) {
  return (
    <section className="section tinted" aria-label="Divisions">
      <div className="wrap">
        <Head eyebrow="Four divisions" title="Choose where" accent="to start." />
        <div className="divisions">
          {divisions.map(d => (
            <button key={d.name} type="button" onClick={() => onSelect(d.name)}>
              <Photo name={d.image} alt="" sizes="(max-width: 520px) 100vw, (max-width: 1000px) 50vw, 320px" />
              <strong>{d.name}</strong>
              <span>{d.text}</span>
              <b>View range <Icon name="arrow" size={16} /></b>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Why() {
  return (
    <section className="section">
      <div className="wrap">
        <Head eyebrow="Why INIZIO" title="Built around" accent="how good spaces are made." />
        <ol className="pillars">
          {pillars.map((p, i) => (
            <li key={p.title} className="reveal">
              <span>0{i + 1}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Spaces({ onOpen }: { onOpen: (category: Category) => void }) {
  return (
    <section className="section tinted blueprint">
      <div className="wrap">
        <Head eyebrow="Where it fits" title="Solutions for" accent="every kind of space." text="Start with the kind of space you are planning, then open the systems that suit it." />
        <div className="spaces">
          {spaces.map((s, i) => (
            <article key={s.title} className="reveal">
              <div className="space-media">
                <Photo name={s.image} alt="" sizes="(max-width: 700px) 100vw, (max-width: 1464px) 50vw, 644px" />
                <div className="space-title">
                  <span>0{i + 1}</span>
                  <h3>{s.title}</h3>
                </div>
              </div>
              <div className="space-body">
                <span className="space-icon"><Icon name={s.icon} size={26} /></span>
                <p>{s.text}</p>
                <ul>
                  {s.links.map(id => {
                    const category = categories.find(c => c.id === id)!;
                    return <li key={id}><button type="button" onClick={() => onOpen(category)}>{category.title} <span><Icon name="arrow" size={16} /></span></button></li>;
                  })}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="section">
      <div className="wrap">
        <Head eyebrow="How we work" title="From first brief to" accent="a confirmed specification." />
        <ol className="timeline">
          {workflow.map(([title, text], i) => (
            <li key={title} className="reveal"><span>Step 0{i + 1}</span><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ol>
        <div className="prepare reveal">
          <div>
            <h3>Before you enquire</h3>
            <p>Four things that make the first discussion more useful. Send what you have; the rest can follow.</p>
            <a className="button solid" href="#enquiry">Send your brief <Icon name="arrow" /></a>
          </div>
          <ul>{checklist.map(c => <li key={c.title}><strong>{c.title}</strong>{c.text}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="questions" className="section tinted">
      <div className="wrap faq">
        <div>
          <p className="eyebrow">Customer support</p>
          <h2>Questions before <em>you begin?</em></h2>
          <p>Answers to help you prepare for a project conversation.</p>
          <a className="text-link" href={`mailto:${CONTACT_EMAIL}`}>Ask us something else <Icon name="arrow" size={16} /></a>
        </div>
        <div>
          {faqs.map(([question, answer], i) => (
            <details key={question} open={i === 0}><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Band() {
  return (
    <section className="band">
      <Photo name="house-cladding" alt="" />
      <div className="wrap reveal">
        <p className="eyebrow">One brief, many connected possibilities</p>
        <h2>Planning a home, an office or a building?</h2>
        <a className="button primary" href="#enquiry">Start your enquiry <Icon name="arrow" /></a>
      </div>
    </section>
  );
}

export function ContactDetails() {
  return (
    <ul className="contact">
      <li><Icon name="mail" size={20} /><span><strong>Email</strong><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></span></li>
      <li><Icon name="pin" size={20} /><span><strong>Service coverage</strong>Project enquiries across India</span></li>
      <li><Icon name="building" size={20} /><span><strong>{LEGAL_NAME}</strong>Architectural systems · Glass · Modular interiors</span></li>
    </ul>
  );
}
