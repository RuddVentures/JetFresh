import Container from "@/components/container";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/hero-bg.png')" }}
      />

      <div className="absolute inset-0 bg-slate-950/72" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/68 to-slate-950/82" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(255,255,255,0.08),transparent_35%)]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-slate-950" />

      <Container className="relative z-10 py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-3xl">
            <div className="inline-flex rounded-full border border-white/10 bg-slate-900/70 px-5 py-2 text-sm font-medium text-slate-100 backdrop-blur-sm">
              Local bin cleaning for OL10, BB4 and surrounding areas
            </div>

            <h1 className="mt-8 text-5xl font-black leading-none tracking-tight text-white sm:text-6xl lg:text-7xl">
              Clean Bins.
              <br />
              <span className="text-lime-300">Freshen Up.</span>
              <br />
              Smarter Kerb Appeal.
            </h1>

            <p className="mt-8 max-w-2xl text-xl leading-9 text-slate-200">
              JetFresh helps households keep bins cleaner and outdoor areas looking
              smarter with simple bin cleaning, driveway and patio cleaning, and
              straightforward local service.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-full bg-lime-300 px-6 py-3.5 text-sm font-semibold !text-slate-950 transition hover:bg-lime-200"
                style={{ color: "#020617" }}
              >
                Explore Services
              </a>

              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-full border border-white/12 bg-slate-800/80 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-slate-700"
              >
                See How It Works
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <span className="rounded-full border border-white/10 bg-slate-900/70 px-4 py-2 text-sm text-slate-100 backdrop-blur-sm">
                Local service
              </span>
              <span className="rounded-full border border-white/10 bg-slate-900/70 px-4 py-2 text-sm text-slate-100 backdrop-blur-sm">
                Monthly plans available
              </span>
              <span className="rounded-full border border-white/10 bg-slate-900/70 px-4 py-2 text-sm text-slate-100 backdrop-blur-sm">
                One-off cleans
              </span>
              <span className="rounded-full border border-white/10 bg-slate-900/70 px-4 py-2 text-sm text-slate-100 backdrop-blur-sm">
                Reliable and professional
              </span>
            </div>
          </div>

          <div>
            <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/30 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-lime-300">
                  JetFresh
                </p>

                <span className="rounded-full border border-white/10 bg-slate-800/90 px-4 py-1.5 text-sm text-slate-100">
                  Done for you
                </span>
              </div>

              <h2 className="mt-4 text-4xl font-bold tracking-tight text-white">
                Cleaner bins and a better first impression
              </h2>

              <div className="mt-8 space-y-5">
                <div className="rounded-3xl border border-white/10 bg-white/95 p-6 shadow-lg">
                  <p className="text-xl font-bold text-slate-900">
                    Bin cleaning available
                  </p>
                  <p className="mt-3 text-lg leading-8 text-slate-700">
                    Keep your household bins fresher, cleaner and more pleasant
                    around the home.
                  </p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/95 p-6 shadow-lg">
                  <p className="text-xl font-bold text-slate-900">
                    Driveways, patios and paths
                  </p>
                  <p className="mt-3 text-lg leading-8 text-slate-700">
                    Exterior surface cleaning that improves the look and feel of
                    your outdoor spaces.
                  </p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/95 p-6 shadow-lg">
                  <p className="text-xl font-bold text-slate-900">
                    Simple pricing and local service
                  </p>
                  <p className="mt-3 text-lg leading-8 text-slate-700">
                    Straightforward options, clear pricing and a service built for
                    nearby households.
                  </p>
                </div>
              </div>

              <div className="mt-8 rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
                  Outcome
                </p>
                <p className="mt-2 text-2xl font-bold text-white">
                  Cleaner bins. Smarter kerb appeal.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}