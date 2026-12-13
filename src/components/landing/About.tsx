import { SectionLabel } from "./SectionLabel";
import Rows from "./Rows";
export default function About() {
  return (
    <section id="approach" className="blockspace bg-paper text-ink">
      <div className="wrap">
        <SectionLabel title="02 — Our approach" note="Four ways forward" />
        <div className="mb-[6vw] grid items-end gap-8 md:grid-cols-[56%_36%]">
          <h2>
            Less theatre.
            <br />
            <span className="text-signal">More traction.</span>
          </h2>
          <p className="text-[max(17px,1.3vw)] opacity-70">
            We bring a rare combination of strategic clarity and practical
            nerve. Every engagement leaves your team with more capability than
            it started with.
          </p>
        </div>
        <Rows />
      </div>
    </section>
  );
}
