import Container from "@/components/container";

const pricing = [
  {
    label: "Starting Point",
    title: "Bin Cleaning",
    value: "From £8 per month",
    text: "A strong entry point for recurring monthly customers.",
  },
  {
    label: "Starting Point",
    title: "Driveway & Patio Cleaning",
    value: "From £60",
    text: "Ideal for one-off exterior cleans and upsell opportunities.",
  },
  {
    label: "Ongoing Option",
    title: "Monthly Plans",
    value: "Available for regular service",
    text: "Built to encourage repeat custom and predictable revenue.",
  },
];

export default function PricingHighlight() {
  return (
    <section id="pricing" className="bg-slate-950 py-20 text-white sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-start">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-lime-300">
              Pricing
            </p>

            <h2 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
              Clear starting points for local cleaning services
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
              Pricing depends on the service you need, the size of the job and
              whether you want a one-off clean or a regular plan.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-lime-300 px-6 py-3 text-sm font-semibold !text-slate-950 transition hover:bg-lime-200"
                style={{ color: "#020617" }}
              >
                Get Started
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-full border border-white/12 bg-slate-800 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
              >
                Explore Services
              </a>
            </div>
          </div>

          <div className="grid gap-5">
            {pricing.map((item) => (
              <div
                key={item.title}
                className="rounded-[2rem] border border-white/10 bg-slate-900/85 p-7 text-white shadow-xl shadow-black/20"
              >
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-lime-300">
                  {item.label}
                </p>
                <h3 className="mt-3 text-2xl font-bold">{item.title}</h3>
                <p className="mt-2 text-lg text-slate-200">{item.value}</p>
                <p className="mt-4 text-base leading-7 text-slate-400">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}