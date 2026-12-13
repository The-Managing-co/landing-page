import Logo from "./Logo";
import { ArrowUpRight } from "lucide-react";
export default function Footer() {
  return (
    <footer className="wrap pb-8 pt-12">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <Logo />
        <p className="order-last w-full text-[max(26px,2.8vw)] tracking-[-.07em] md:order-none md:w-auto">
          Potential, operationalised.
        </p>
        <a className="disc" href="#top" aria-label="Back to top">
          <ArrowUpRight />
        </a>
      </div>
      <div className="meta mt-[7vw] flex flex-wrap justify-between gap-4">
        <span>© 2026 The Managing Co.</span>
        <div className="flex gap-4">
          {process.env.NEXT_PUBLIC_LINKEDIN && (
            <a href={process.env.NEXT_PUBLIC_LINKEDIN}>LinkedIn</a>
          )}
          {process.env.NEXT_PUBLIC_INSTAGRAM && (
            <a href={process.env.NEXT_PUBLIC_INSTAGRAM}>Instagram</a>
          )}
          <a href="mailto:hello@themanaging.co?subject=Privacy">
            Privacy enquiries
          </a>
        </div>
      </div>
    </footer>
  );
}
