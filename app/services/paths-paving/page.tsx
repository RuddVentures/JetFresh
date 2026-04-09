import type { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Contact from "@/components/contact";
import Container from "@/components/container";

export const metadata: Metadata = {
  title: "Paths & Paving Cleaning | JetFresh",
  description:
    "Paths and paving cleaning from JetFresh across OL10, BB4 and surrounding areas.",
};

const included = [
  "Targeted cleaning for paths and paving sections",
  "Ideal for smaller outdoor areas",
  "Can be combined with other JetFresh services",
  "Quoted based on the work required",
];

const whyChoose = [
  "Perfect for front paths, side access areas and smaller paved sections",
  "A strong option when a full driveway clean is not needed",
  "Helps outdoor spaces look tidier, cleaner and better maintained",
];

const suitableFor = [
  "Front paths needing a cleaner look",
  "Side access areas with built-up dirt",
  "Smaller exterior areas that need brightening up",
];

const process = [
  {
    title: "Tell us the area",
    text: "Let JetFresh know which paths or paved sections need attention and whether this is a standalone job.",
  },
  {
    title: "We price the work",
    text: "Your quote is based on size, condition and whether the clean is combined with another service.",
  },
  {
    title: "Enjoy a tidier finish",
    text: "Smaller outdoor areas get the same cleaner, smarter look that helps the whole property feel better kept.",
  },
];

export default function PathsPavingPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Header />

      <section className="relative overflow-hidden border-b border-white/10 bg-slate-950 py-20 sm:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(163,230,53,0.12),transparent_26%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.05),transparent_28%)]" />

        <Container className="relative z-10">
          <a
            href="/#services"
            className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10"
          >
            ← Back to services
          </a>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="max-w-4xl">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-lime-300">
                JetFresh Service
              </p>

              <h1 className="mt-4 text-5xl font-black tracking-tight text-white sm:text-6xl">
                Paths & Paving
              </h1>

              <p className="mt-6 max-w-3xl text-xl leading-9 text-slate-300">
                A focused exterior cleaning service for paths, paving and
                smaller surface areas that need a cleaner, tidier and more
                presentable finish.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <div className="rounded-full border border-lime-300/30 bg-lime-300/10 px-5 py-3 text-sm font-semibold text-lime-200">
                  Quote provided
                </div>

                <div className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200">
                  Ideal for smaller exterior areas
                </div>

                <div className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200">
                  Can be combined with other services
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="/#contact"
                  className="inline-flex items-center justify-center rounded-full bg-lime-300 px-6 py-3.5 text-sm font-semibold !text-slate-950 transition hover:bg-lime-200"
                  style={{ color: "#020617" }}
                >
                  Get a Quote
                </a>

                <a
                  href="https://wa.me/447386478310"
                  className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  WhatsApp JetFresh
                </a>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-7 shadow-2xl shadow-black/25 backdrop-blur-sm">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-lime-300">
                Why customers choose this
              </p>

              <h2 className="mt-4 text-3xl font-black tracking-tight text-white">
                Ideal for smaller spaces that still need a smart finish
              </h2>

              <div className="mt-6 space-y-4">
                {whyChoose.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/8 bg-slate-950/60 px-4 py-4 text-sm leading-6 text-slate-200"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-[1.5rem] border border-lime-300/20 bg-lime-300/10 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-lime-200">
                  Pricing
                </p>
                <p className="mt-2 text-4xl font-black text-white">
                  Quote provided
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-200">
                  Ideal when you need a smaller exterior area cleaned without
                  committing to a larger full-surface service.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-slate-900 py-20 text-white sm:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-[2rem] border border-white/10 bg-slate-950/60 p-8">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-lime-300">
                What’s included
              </p>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-white">
                A cleaner look for paths, paving and access areas
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-300">
                This service works well for homes where the main requirement is
                cleaner paths, smaller paved areas or side access sections that
                need freshening up without a larger full-surface clean.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {included.map((item) => (
                  <div
                    key={item}
                    className="rounded-[1.5rem] border border-white/8 bg-white/5 p-5"
                  >
                    <p className="text-sm font-medium leading-6 text-slate-200">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              <div className="rounded-[2rem] border border-white/10 bg-slate-950/60 p-8">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-lime-300">
                  Best suited to
                </p>
                <h2 className="mt-4 text-3xl font-black tracking-tight text-white">
                  Great for smaller exterior tidy-ups
                </h2>

                <ul className="mt-6 space-y-3">
                  {suitableFor.map((item) => (
                    <li
                      key={item}
                      className="rounded-2xl border border-white/8 bg-white/5 px-4 py-4 text-sm leading-6 text-slate-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-slate-950/60 p-8">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-lime-300">
                  Pricing guide
                </p>
                <h2 className="mt-4 text-3xl font-black tracking-tight text-white">
                  Quoted to suit the job
                </h2>

                <div className="mt-6 rounded-[1.5rem] border border-lime-300/20 bg-lime-300/10 p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-lime-200">
                    Pricing
                  </p>
                  <p className="mt-2 text-4xl font-black text-white">
                    Quote provided
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-200">
                    Pricing is confirmed based on area size, condition and
                    whether the work is standalone or combined with another
                    service.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-white/10 bg-slate-950 py-20 text-white sm:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-lime-300">
              How it works
            </p>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-white">
              Easy quoting for smaller exterior jobs
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {process.map((step, index) => (
              <div
                key={step.title}
                className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-lime-300 text-sm font-black text-slate-950">
                  {index + 1}
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {step.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-[2rem] border border-lime-300/20 bg-lime-300/10 p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-lime-200">
                  Need a smaller area cleaning?
                </p>
                <h3 className="mt-3 text-3xl font-black tracking-tight text-white">
                  Get a quote for paths and paving
                </h3>
                <p className="mt-3 text-base leading-7 text-slate-100">
                  Ideal for smaller outdoor sections that still need to look
                  clean, tidy and well kept.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href="/#contact"
                  className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-900"
                >
                  Enquire Now
                </a>
                <a
                  href="https://wa.me/447386478310"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  Message on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Contact />
      <Footer />
    </main>
  );
}