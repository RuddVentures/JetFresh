import Container from "@/components/container";

export default function Contact() {
  return (
    <section id="contact" className="bg-slate-950 py-20 text-white sm:py-24">
      <Container>
        <div className="rounded-[2rem] border border-slate-700 bg-slate-900 px-8 py-12 text-white shadow-2xl sm:px-12 sm:py-16">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-lime-300">
            Get Started
          </p>

          <h2 className="mt-4 max-w-3xl text-4xl font-black tracking-tight text-white sm:text-5xl">
            Want a cleaner, fresher outside space?
          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            Get in touch and we will show you the best starting point for your
            home, whether that is regular bin cleaning or a one-off exterior
            clean.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://wa.me/447386478310"
              className="inline-flex items-center justify-center rounded-full bg-lime-300 px-6 py-3.5 text-sm font-semibold !text-slate-950 transition hover:bg-lime-200"
              style={{ color: "#020617" }}
            >
              WhatsApp Us
            </a>

            <a
              href="mailto:hello@jetfresh.co.uk"
              className="inline-flex items-center justify-center rounded-full border border-slate-600 bg-slate-800 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              Email JetFresh
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}