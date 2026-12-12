'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    companyName: '',
    email: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.email) return;
    setIsSubmitted(true);
  };

  const inputClasses =
    'w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F2] dark:bg-[#1A1A1A] border border-[#0A0A0A]/12 dark:border-[#414141]/70 text-[#0A0A0A] dark:text-[#F0EDE4] placeholder:text-[#414141]/50 dark:placeholder:text-[#F0EDE4]/35 text-xs focus:outline-none focus:border-[#0A0A0A] dark:focus:border-[#E9CA32] transition-colors';

  return (
    <section
      id="contact"
      className="relative z-20 w-full overflow-hidden bg-white dark:bg-[#0A0A0A] text-[#0A0A0A] dark:text-[#F0EDE4] py-20 sm:py-24 px-4 sm:px-6 transition-colors duration-300"
    >
      <div className="mx-auto max-w-6xl">
        {/* Main Split Contact Container */}
        <div
          data-aos="fade-up"
          className="relative overflow-hidden rounded-3xl border border-[#0A0A0A]/12 dark:border-[#414141]/70 bg-[#0A0A0A] dark:bg-[#121212] text-[#F0EDE4] p-6 sm:p-10 lg:p-12 shadow-2xl"
        >
          {/* Subtle Brand Yellow & Graphite Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 h-[460px] w-[460px] rounded-full opacity-35 blur-[80px]"
            style={{
              background:
                'radial-gradient(circle, rgba(233, 202, 50, 0.35) 0%, rgba(41, 41, 41, 0.4) 55%, transparent 78%)',
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Copy & Direct Callout */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E9CA32]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E9CA32]" />
                  <span>07 · Contact Us</span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-medium tracking-[-0.03em] leading-[1.1] text-[#F0EDE4] mb-4">
                  We&apos;re just one <br />
                  <span className="text-[#E9CA32]">message away.</span>
                </h2>

                <p className="text-xs sm:text-sm text-[#F0EDE4]/70 leading-relaxed max-w-md mb-8">
                  Have a product roadmap, AI workflow, mobile app, or SEO goal in mind? Reach out and our engineering leads will map the fastest path to launch.
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F0EDE4]/50 block mb-1.5">
                    Prefer a live walkthrough?
                  </span>
                  <div className="text-xs sm:text-sm text-[#F0EDE4]/85">
                    Schedule a 30-min discovery session{' '}
                    <Link
                      href="#contact"
                      className="font-medium text-[#E9CA32] underline underline-offset-4 hover:text-[#f0d54a] inline-flex items-center gap-1"
                    >
                      Book a Call <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                <div className="pt-5 border-t border-white/10">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F0EDE4]/50 block mb-3">
                    Connect with us
                  </span>
                  <div className="flex items-center gap-2.5 text-xs">
                    {['X / Twitter', 'LinkedIn', 'GitHub'].map((network) => (
                      <a
                        key={network}
                        href={`https://${network === 'X / Twitter' ? 'x.com' : network.toLowerCase() + '.com'}`}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-medium text-[#F0EDE4]/85 hover:border-[#E9CA32]/60 hover:text-[#E9CA32] transition-colors"
                      >
                        {network}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Clean Form Card */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="w-full max-w-[460px] rounded-2xl bg-white dark:bg-[#0A0A0A] border border-white/15 p-6 sm:p-7 text-[#0A0A0A] dark:text-[#F0EDE4] shadow-2xl">
                {isSubmitted ? (
                  <div className="py-10 text-center flex flex-col items-center justify-center">
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#E9CA32]/20 text-[#0A0A0A] dark:text-[#E9CA32]">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#0A0A0A] dark:text-[#F0EDE4] mb-1">
                      Inquiry Received
                    </h3>
                    <p className="text-xs text-[#414141] dark:text-[#F0EDE4]/70 mb-5 leading-relaxed max-w-xs">
                      Thank you, <span className="font-semibold">{formData.firstName}</span>. Our team will respond within one business day.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          firstName: '',
                          lastName: '',
                          companyName: '',
                          email: '',
                          message: '',
                        });
                      }}
                      className="rounded-full bg-[#0A0A0A] dark:bg-[#E9CA32] px-5 py-2 text-xs font-medium text-[#F0EDE4] dark:text-[#0A0A0A] hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      Send Another
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-medium text-[#0A0A0A] dark:text-[#F0EDE4]/85 mb-1.5">
                          First Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="First name"
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                          className={inputClasses}
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-medium text-[#0A0A0A] dark:text-[#F0EDE4]/85 mb-1.5">
                          Last Name
                        </label>
                        <input
                          type="text"
                          placeholder="Last name"
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                          className={inputClasses}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-[#0A0A0A] dark:text-[#F0EDE4]/85 mb-1.5">
                        Company
                      </label>
                      <input
                        type="text"
                        placeholder="Company or organization"
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        className={inputClasses}
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-[#0A0A0A] dark:text-[#F0EDE4]/85 mb-1.5">
                        Work Email
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={inputClasses}
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-[#0A0A0A] dark:text-[#F0EDE4]/85 mb-1.5">
                        Project Scope
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Tell us about your web, AI, mobile, or SEO goals..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className={`${inputClasses} resize-none`}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#0A0A0A] dark:bg-[#E9CA32] py-3 text-xs sm:text-sm font-medium text-[#F0EDE4] dark:text-[#0A0A0A] hover:bg-[#292929] dark:hover:bg-[#f0d54a] transition-all active:scale-[0.99] cursor-pointer"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
