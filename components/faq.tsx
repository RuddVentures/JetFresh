import Container from "@/components/container";

const faqs = [
  {
    question: "How much does bin cleaning cost?",
    answer:
      "Regular bin cleaning starts from £8 per month. One-off services and exterior cleaning are quoted based on the work required.",
  },
  {
    question: "Do you offer monthly plans?",
    answer:
      "Yes. JetFresh offers monthly plans for customers who want a regular and convenient cleaning service.",
  },
  {
    question: "Which areas do you cover?",
    answer:
      "JetFresh covers OL10, BB4 and surrounding areas. If you are nearby, send an enquiry and we can confirm availability.",
  },
  {
    question: "Do you also clean patios and driveways?",
    answer:
      "Yes. Alongside bin cleaning, JetFresh also offers driveway, patio, path and paving cleaning.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="bg-slate-900 py-20 text-white sm:py-24">
      <Container>
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-lime-400">
            FAQ
          </p>

          <h2 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
            Common questions
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-300">
            A few quick answers before you get in touch.
          </p>
        </div>

        <div className="mt-12 space-y-5">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-[2rem] border border-slate-700 bg-slate-800 p-8 shadow-lg"
            >
              <h3 className="text-2xl font-bold tracking-tight text-white">
                {faq.question}
              </h3>
              <p className="mt-4 text-lg leading-8 text-slate-300">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}