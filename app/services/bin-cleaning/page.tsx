import type { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Contact from "@/components/contact";
import Container from "@/components/container";

export const metadata: Metadata = {
  title: "Bin Cleaning | JetFresh",
  description:
    "Regular and one-off bin cleaning from JetFresh across OL10, BB4 and surrounding areas.",
};

const included = [
  "Regular monthly cleaning plans available",
  "One-off cleans available",
  "Cleaner, fresher bins with less build-up and odour",
  "Simple local service for homes across surrounding areas",
];

const whyChoose = [
  "Straightforward pricing with a clear starting point",
  "Ideal for ongoing monthly upkeep or occasional refresh cleans",
  "Designed for households that want cleaner, more hygienic bins",
];

const suitableFor = [
  "Homes that want regular upkeep",
  "Customers looking for a simple monthly service",
  "One-off refresh cleans when bins need attention",
];

const process = [
  {
    title: "Choose your service",
    text: "Tell us whether you want a monthly plan or a one-off clean and we will guide you to the best option.",
  },
  {
    title: "We confirm pricing",
    text: "You get a clear quote based on the type of service you need and any specific requirements.",
  },
  {
    title: "Enjoy cleaner bins",
    text: "A simple service that helps keep bins fresher, cleaner and more pleasant around the home.",
  },
];

export default function BinCleaningPage() {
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
                Bin Cleaning
              </h1>

              <p className="mt-6 max-w-3xl text-xl leading-9 text-slate-300">
                A simple, professional service to help keep household bins
                cleaner, fresher and more hygienic, with both regular monthly
                plans and one-off cleans available.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <div className="rounded-full border border-lime-300/30 bg-lime-300/10 px-5 py-3 text-sm font-semibold text-lime-200">
                  From £8 per month
                </div>

                <div className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200">
                  Monthly plans available
                </div>

                <div className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200">
                  One-off cleans available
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
                Cleaner bins without the hassle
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
                  Starting from
                </p>
                <p className="mt-2 text-4xl font-black text-white">
                  £8 per month
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-200">
                  A strong option for customers who want an easy monthly service
                  rather than waiting until bins become unpleasant.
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
                A simple service for cleaner bins at home
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-300">
                This service is ideal for households that want bins kept in a
                better condition over time, as well as customers who simply want
                a one-off clean when bins need freshening up.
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
                  Great for ongoing upkeep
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
                  Clear starting point
                </h2>

                <div className="mt-6 rounded-[1.5rem] border border-lime-300/20 bg-lime-300/10 p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-lime-200">
                    Starting from
                  </p>
                  <p className="mt-2 text-4xl font-black text-white">
                    £8 per month
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-200">
                    Final pricing can vary depending on service frequency,
                    property needs and whether the clean is one-off or ongoing.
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
              Quick, simple and easy to book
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
                  Ready to get started?
                </p>
                <h3 className="mt-3 text-3xl font-black tracking-tight text-white">
                  Ask about monthly subscriptions from £8 per month
                </h3>
                <p className="mt-3 text-base leading-7 text-slate-100">
                  If you want a cleaner, more consistent setup at home, JetFresh
                  can help with a simple recurring plan.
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