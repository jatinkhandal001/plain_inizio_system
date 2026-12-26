import { useEffect, useState } from "react";
import Catalogue, { ALL } from "./components/Catalogue";
import FeaturedRanges from "./components/FeaturedRanges";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Guide from "./components/Guide";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductDrawer from "./components/ProductDrawer";
import { About, Band, ContactDetails, Divisions, Faq, Process, Spaces, Why } from "./components/Sections";
import { categories, type Category } from "./data";
import EnquiryForm, { NOT_SURE } from "./EnquiryForm";
import { Icon } from "./ui";

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView();
}

function BackToTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return <a className={shown ? "to-top shown" : "to-top"} href="#top" aria-label="Back to top"><Icon name="up" /></a>;
}

function App() {
  const [category, setCategory] = useState(NOT_SURE);
  const [division, setDivision] = useState(ALL);
  const [opened, setOpened] = useState<Category | null>(null);

  // The page renders after load, so the browser cannot jump to a shared #section link itself.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) scrollToSection(id);
  }, []);

  function enquire(title: string) {
    setOpened(null);
    setCategory(title);
    // Wait for an open dialog to close and release page scrolling.
    requestAnimationFrame(() => {
      scrollToSection("enquiry");
      document.getElementById("enquiry-title")?.focus({ preventScroll: true });
    });
  }

  function showDivision(name: string) {
    setDivision(name);
    scrollToSection("solutions");
  }

  return (
    <>
      <a className="skip" href="#content">Skip to content</a>
      <span id="top" />
      <Header />

      <main id="content">
        <Hero onOpen={setOpened} />
        <About />
        <Divisions onSelect={showDivision} />
        <Catalogue division={division} onDivision={setDivision} onOpen={setOpened} onEnquire={enquire} />
        <FeaturedRanges onOpen={setOpened} />
        <Why />
        <Spaces onOpen={setOpened} />
        <Guide />
        <Gallery />
        <Process />
        <Faq />
        <Band />

        <section id="enquiry" className="section dark">
          <div className="wrap enquiry">
            <div>
              <p className="eyebrow">Project enquiry</p>
              <h2>Tell us what you have <em>in mind.</em></h2>
              <p>Share a few details. The more we understand about the space, the more useful the first discussion can be.</p>
              <ContactDetails />
            </div>
            <div className="form-card">
              <h3 id="enquiry-title" tabIndex={-1}>Request a proposal</h3>
              <p className="selected" aria-live="polite">{category !== NOT_SURE && <>Enquiring about <strong>{category}</strong></>}</p>
              <EnquiryForm categories={categories.map(c => c.title)} category={category} onCategoryChange={setCategory} />
            </div>
          </div>
        </section>
      </main>

      <Footer onOpen={setOpened} />
      <BackToTop />
      {opened && <ProductDrawer category={opened} onClose={() => setOpened(null)} onEnquire={enquire} />}
    </>
  );
}

export default App;
