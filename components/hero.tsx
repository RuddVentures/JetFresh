import Container from "@/components/container";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/hero-bg.png')" }}
      />

      <div className="absolute inset-0 bg-slate-950/78" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/72 to-slate-950/85" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(255,255,255,0.08),transparent_35%)]" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-slate-950 sm:h-32" />

      <Container className="relative z-10 py-14 sm:py-20 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <div className="max-w-3xl">
            <div className="inline-flex max-w-full rounded-full border border-white/10 bg-slate-900/70 px-4 py-2 text-xs font-medium text-slate-100 backdrop-blur-sm sm:px-5 sm:text-sm">
              Local bin cleaning for OL10, BB4 and surrounding areas
            </div>

            <h1 className="mt-6 text-4xl font-black leading-[0.95] tracking-tight text-white sm:mt-8 sm:text-5xl lg:text-7xl">
              Clean Bins.
              <br />
              <span className="text-lime-300">Freshen Up.</span>
              <br />
              Smarter Kerb Appeal.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-200 sm:mt-8 sm:text-lg sm:leading-8 lg:text-xl lg:leading-9">
              JetFresh helps households keep bins cleaner and outdoor areas
              looking smarter with simple bin cleaning, driveway and patio
              cleaning, and straightforward local service.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
              <a
                href="#services"
                className="inline-flex w-full items-center justify-center rounded-full bg-lime-300 px-6 py-3.5 text-sm font-semibold !text-slate-950 transition hover:bg-lime-200 sm:w-auto"
                style={{ color: "#020617" }}
              >
                Explore Services
              </a>

              <a
                href="#how-it-works"
                className="inline-flex w-full items-center justify-center rounded-full border border-white/12 bg-slate-800/80 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-slate-700 sm:w-auto"
              >
                See How It Works
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 sm:mt-10">
              <span className="rounded-full border border-white/10 bg-slate-900/70 px-4 py-2 text-xs text-slate-100 backdrop-blur-sm sm:text-sm">
                Local service
              </span>
              <span className="rounded-full border border-white/10 bg-slate-900/70 px-4 py-2 text-xs text-slate-100 backdrop-blur-sm sm:text-sm">
                Monthly plans available
              </span>
              <span className="rounded-full border border-white/10 bg-slate-900/70 px-4 py-2 text-xs text-slate-100 backdrop-blur-sm sm:text-sm">
                One-off cleans
              </span>
              <span className="rounded-full border border-white/10 bg-slate-900/70 px-4 py-2 text-xs text-slate-100 backdrop-blur-sm sm:text-sm">
                Reliable and professional
              </span>
            </div>
          </div>

          <div>
            <div className="rounded-[1.6rem] border border-white/10 bg-slate-900/80 p-4 shadow-2xl shadow-black/30 backdrop-blur-md sm:rounded-[2rem] sm:p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-lime-300">
                  JetFresh
                </p>

                <span className="inline-flex w-fit rounded-full border border-white/10 bg-slate-800/90 px-4 py-1.5 text-sm text-slate-100">
                  Done for you
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                Cleaner bins and a better first impression
              </h2>

              <div className="mt-6 space-y-4 sm:mt-8 sm:space-y-5">
                <div className="rounded-[1.5rem] border border-white/10 bg-white/95 p-5 shadow-lg sm:rounded-3xl sm:p-6">
                  <p className="text-lg font-bold text-slate-900 sm:text-xl">
                    Bin cleaning available
                  </p>
                  <p className="mt-2 text-base leading-7 text-slate-700 sm:mt-3 sm:text-lg sm:leading-8">
                    Keep your household bins fresher, cleaner and more pleasant
                    around the home.
                  </p>
                </div>

                <div className="rounded-[1.5rem] border border-white/10 bg-white/95 p-5 shadow-lg sm:rounded-3xl sm:p-6">
                  <p className="text-lg font-bold text-slate-900 sm:text-xl">
                    Driveways, patios and paths
                  </p>
                  <p className="mt-2 text-base leading-7 text-slate-700 sm:mt-3 sm:text-lg sm:leading-8">
                    Exterior surface cleaning that improves the look and feel of
                    your outdoor spaces.
                  </p>
                </div>

                <div className="rounded-[1.5rem] border border-white/10 bg-white/95 p-5 shadow-lg sm:rounded-3xl sm:p-6">
                  <p className="text-lg font-bold text-slate-900 sm:text-xl">
                    Simple pricing and local service
                  </p>
                  <p className="mt-2 text-base leading-7 text-slate-700 sm:mt-3 sm:text-lg sm:leading-8">
                    Straightforward options, clear pricing and a service built
                    for nearby households.
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-slate-950/80 p-4 sm:mt-8 sm:rounded-3xl sm:p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-300 sm:text-sm">
                  Outcome
                </p>
                <p className="mt-2 text-xl font-bold text-white sm:text-2xl">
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