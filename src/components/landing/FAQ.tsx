import { SectionLabel } from "./SectionLabel";
import Rows from "./Rows";
export default function FAQ() {
  return (
    <section className="wrap blockspace" id="faq">
      <SectionLabel title="04 — Questions, answered" note="Before we begin" />
      <div className="grid gap-10 md:grid-cols-[47%_45%] md:justify-between">
        <h2>
          Good
          <br />
          questions
          <br />
          <span className="text-signal">
            make better
            <br />
            work.
          </span>
        </h2>
        <Rows faq />
      </div>
    </section>
  );
}
