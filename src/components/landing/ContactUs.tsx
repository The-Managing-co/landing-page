"use client";
import { ArrowUpRight } from "lucide-react";
import { toast } from "@/src/hooks/use-toast";
const email = "hello@themanaging.co";
export default function ContactUs() {
  return (
    <section id="contact" className="blockspace bg-card">
      <div className="wrap grid gap-12 md:grid-cols-[50%_44%] md:justify-between">
        <div>
          <p className="dot">Ready when you are</p>
          <h2 className="mb-7 mt-[4vw] text-[max(49px,7vw)] font-normal leading-[.9]">
            Let’s make
            <br />
            your
            <br />
            <span className="text-signal">next move.</span>
          </h2>
          <p className="max-w-[19em] text-[max(16px,1.1vw)] opacity-70">
            Tell us where you’re headed. We’ll help you work out what it takes
            to get there.
          </p>
          <p className="mt-12 font-mono text-xs leading-loose opacity-70">
            <a href={"mailto:" + email}>{email}</a>
            <br />
            New York · London · Everywhere
          </p>
        </div>
        <form
          className="space-y-6"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            const body = Array.from(
              data,
              ([key, value]) => key + " — " + value,
            ).join("\n");
            window.location.href =
              "mailto:" +
              email +
              "?subject=Project%20enquiry&body=" +
              encodeURIComponent(body);
            toast({
              title: "Finish sending in your email app",
              description: "If it didn’t open, email " + email + " directly.",
            });
          }}
        >
          {[
            ["Name", "Your name"],
            ["Email", "you@company.com"],
            ["Company", "The company you’re building"],
            ["What can we help with?", "A little about the challenge…"],
          ].map(([name, placeholder], i) => {
            const props = {
              name,
              placeholder,
              required: i !== 2,
              className:
                "block w-full border-b border-white/15 bg-transparent py-4 text-lg placeholder:text-white/35 focus:border-signal focus:outline-none",
            };
            return (
              <label key={name} className="block">
                <span className="meta">{name}</span>
                {i === 3 ? (
                  <textarea rows={3} {...props} />
                ) : (
                  <input type={i === 1 ? "email" : "text"} {...props} />
                )}
              </label>
            );
          })}
          <button className="flex w-full justify-between bg-signal p-5 font-bold text-ink hover:bg-paper">
            Send enquiry <ArrowUpRight />
          </button>
          <p className="text-xs text-white/60">
            Opens a draft in your email app.
          </p>
        </form>
      </div>
    </section>
  );
}
