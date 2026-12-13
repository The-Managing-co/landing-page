import { SectionLabel } from "./SectionLabel";
import Hero from "./Hero";
import Services from "./Services";
import About from "./About";
import Work from "./Work";
import Testimonials from "./Testimonials";
import FAQ from "./FAQ";
import ContactUs from "./ContactUs";
export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <div id="about">
        <About />
      </div>
      <section className="wrap blockspace" id="work">
        <SectionLabel title="03 — Selected work" note="Proof, not promises" />
        <div className="mb-[5vw] flex flex-wrap items-end justify-between gap-6">
          <h2>
            Some things
            <br />
            <span className="text-signal">we’ve made</span>
          </h2>
          <p className="max-w-[17em] text-[max(16px,1.1vw)] opacity-70">
            For leaders who know standing still is the riskiest move of all.
          </p>
        </div>
        <Work />
      </section>
      <Testimonials />
      <FAQ />
      <ContactUs />
    </main>
  );
}
