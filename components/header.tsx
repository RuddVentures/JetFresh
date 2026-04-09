"use client";

import { useEffect, useState } from "react";
import Container from "@/components/container";

const serviceLinks = [
  {
    title: "Bin Cleaning",
    href: "/services/bin-cleaning",
    price: "From £8 per month",
    text: "Regular and one-off bin cleaning for cleaner, fresher household bins.",
  },
  {
    title: "Driveway & Patio Cleaning",
    href: "/services/driveway-patio-cleaning",
    price: "From £60",
    text: "Pressure washing for driveways and patios to improve presentation.",
  },
  {
    title: "Paths & Paving",
    href: "/services/paths-paving",
    price: "Quote provided",
    text: "Targeted exterior cleaning for paths, paving and smaller outdoor areas.",
  },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        setMobileServicesOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/95 backdrop-blur-xl">
      <Container>
        <div className="flex h-18 min-h-[72px] items-center justify-between gap-4 sm:h-20">
          <a href="/" className="flex min-w-0 items-center gap-3">
            <img
              src="/logo.png"
              alt="JetFresh"
              className="h-10 w-auto object-contain sm:h-11"
            />

            <div className="min-w-0">
              <p className="truncate text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                Jet<span className="text-lime-300">Fresh</span>
              </p>
              <p className="text-[10px] uppercase tracking-[0.22em] text-slate-300 sm:text-xs sm:tracking-[0.25em]">
                Bin Cleaning
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-6 md:flex lg:gap-8">
            <div className="group relative">
              <a
                href="/#services"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-200 transition hover:text-lime-300"
              >
                Services
                <span className="text-xs text-slate-400 transition group-hover:text-lime-300">
                  ▾
                </span>
              </a>

              <div className="pointer-events-none absolute left-1/2 top-full w-[27rem] -translate-x-1/2 pt-4 opacity-0 transition duration-200 group-hover:pointer-events-auto group-hover:opacity-100">
                <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/95 p-3 shadow-2xl shadow-black/30 backdrop-blur-xl">
                  <div className="rounded-[1.4rem] border border-white/6 bg-white/5 p-2">
                    {serviceLinks.map((service) => (
                      <a
                        key={service.title}
                        href={service.href}
                        className="block rounded-[1.2rem] px-4 py-4 transition hover:bg-white/6"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-base font-bold text-white">
                              {service.title}
                            </p>
                            <p className="mt-1 text-sm leading-6 text-slate-300">
                              {service.text}
                            </p>
                          </div>

                          <span className="shrink-0 rounded-full border border-lime-300/30 bg-lime-300/12 px-3 py-1 text-xs font-semibold text-lime-200">
                            {service.price}
                          </span>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <a
              href="/#how-it-works"
              className="text-sm font-medium text-slate-200 transition hover:text-lime-300"
            >
              How It Works
            </a>
            <a
              href="/#faq"
              className="text-sm font-medium text-slate-200 transition hover:text-lime-300"
            >
              FAQ
            </a>
            <a
              href="/#contact"
              className="text-sm font-medium text-slate-200 transition hover:text-lime-300"
            >
              Contact
            </a>
          </nav>

          <div className="hidden md:block">
            <a
              href="/#contact"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-lime-300 px-5 py-3 text-sm font-semibold !text-slate-950 transition hover:bg-lime-200"
              style={{ color: "#020617" }}
            >
              Get a Quote
            </a>
          </div>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10 md:hidden"
          >
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 top-0 h-0.5 w-5 bg-current transition ${
                  mobileMenuOpen ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] h-0.5 w-5 bg-current transition ${
                  mobileMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[14px] h-0.5 w-5 bg-current transition ${
                  mobileMenuOpen ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </Container>

      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-slate-950/98 md:hidden">
          <Container className="py-4">
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-left text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <span>Services</span>
                <span className="text-slate-300">
                  {mobileServicesOpen ? "−" : "+"}
                </span>
              </button>

              {mobileServicesOpen && (
                <div className="space-y-3 rounded-[1.5rem] border border-white/10 bg-white/5 p-3">
                  {serviceLinks.map((service) => (
                    <a
                      key={service.title}
                      href={service.href}
                      onClick={closeMenus}
                      className="block rounded-[1.2rem] border border-white/8 bg-slate-950/60 px-4 py-4 transition hover:bg-slate-900"
                    >
                      <div className="flex flex-col gap-3">
                        <div>
                          <p className="text-base font-bold text-white">
                            {service.title}
                          </p>
                          <p className="mt-1 text-sm leading-6 text-slate-300">
                            {service.text}
                          </p>
                        </div>

                        <span className="inline-flex w-fit rounded-full border border-lime-300/30 bg-lime-300/12 px-3 py-1 text-xs font-semibold text-lime-200">
                          {service.price}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              )}

              <a
                href="/#how-it-works"
                onClick={closeMenus}
                className="block rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                How It Works
              </a>

              <a
                href="/#faq"
                onClick={closeMenus}
                className="block rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                FAQ
              </a>

              <a
                href="/#contact"
                onClick={closeMenus}
                className="block rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Contact
              </a>

              <a
                href="/#contact"
                onClick={closeMenus}
                className="inline-flex w-full items-center justify-center rounded-full bg-lime-300 px-5 py-3.5 text-sm font-semibold !text-slate-950 transition hover:bg-lime-200"
                style={{ color: "#020617" }}
              >
                Get a Quote
              </a>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}