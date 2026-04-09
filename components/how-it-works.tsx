import Container from "@/components/container";

const steps = [
  {
    number: "1",
    title: "Tell us what you need",
    text: "Let us know whether you need bin cleaning, driveway cleaning, patio cleaning or a combination.",
  },
  {
    number: "2",
    title: "We confirm the best option",
    text: "We recommend the right service and explain pricing clearly before anything goes ahead.",
  },
  {
    number: "3",
    title: "We carry out the clean",
    text: "Your clean is completed professionally with a focus on reliability, presentation and convenience.",
  },
  {
    number: "4",
    title: "You enjoy the result",
    text: "Your bins and exterior areas look cleaner, fresher and better maintained.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative bg-slate-900 py-20 text-white sm:py-24"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-slate-950 to-transparent" />

      <Container>
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-lime-300">
            How It Works
          </p>

          <h2 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
            A straightforward service built around your home
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-300">
            We keep everything simple, from first enquiry through to the finished
            clean.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-[2rem] border border-white/10 bg-slate-800/85 p-8 shadow-lg shadow-black/20"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-lime-300 text-xl font-bold text-slate-950">
                {step.number}
              </div>

              <h3 className="mt-6 text-2xl font-bold tracking-tight text-white">
                {step.title}
              </h3>

              <p className="mt-4 text-lg leading-8 text-slate-300">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}