import Container from "@/components/container";

const services = [
  {
    title: "Bin Cleaning",
    href: "/services/bin-cleaning",
    price: "From £8 per month",
    text: "Regular and one-off bin cleaning to help keep household bins cleaner, fresher and more hygienic.",
    points: [
      "Monthly plans available",
      "One-off cleans available",
      "Ideal for reducing smells and build-up",
    ],
  },
  {
    title: "Driveway & Patio Cleaning",
    href: "/services/driveway-patio-cleaning",
    price: "From £60",
    text: "Pressure washing for driveways and patios to remove dirt, improve presentation and refresh outdoor areas.",
    points: [
      "Great for one-off refresh cleans",
      "Helps improve kerb appeal",
      "Clear pricing based on size and condition",
    ],
  },
  {
    title: "Paths & Paving",
    href: "/services/paths-paving",
    price: "Quote provided",
    text: "A focused exterior cleaning option for paths, paving sections and smaller outdoor areas that need a smarter finish.",
    points: [
      "Ideal for front paths and side access areas",
      "Can be combined with other services",
      "Best quoted based on scope of work",
    ],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative bg-slate-950 py-20 text-white sm:py-24"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-slate-900/40 to-transparent" />

      <Container>
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-lime-300">
            Our Services
          </p>

          <h2 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
            Clear service options without overcrowding the homepage
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-300">
            Choose the service you want to learn more about and view a dedicated
            page with fuller information, pricing guidance and the right next
            step.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="flex h-full flex-col rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-xl shadow-black/20"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-full border border-lime-300/25 bg-lime-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-lime-200">
                  Service
                </span>

                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200">
                  {service.price}
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-black tracking-tight text-white">
                {service.title}
              </h3>

              <p className="mt-4 text-lg leading-8 text-slate-300">
                {service.text}
              </p>

              <ul className="mt-6 space-y-3">
                {service.points.map((point) => (
                  <li
                    key={point}
                    className="rounded-2xl border border-white/8 bg-white/5 px-4 py-3 text-sm leading-6 text-slate-200"
                  >
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={service.href}
                  className="inline-flex items-center justify-center rounded-full bg-lime-300 px-5 py-3 text-sm font-semibold !text-slate-950 transition hover:bg-lime-200"
                  style={{ color: "#020617" }}
                >
                  View Service Page
                </a>

                <a
                  href="/#contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Ask a Question
                </a>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}