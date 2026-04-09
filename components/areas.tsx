import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";

const areas = ["OL10", "BB4", "Heywood", "Rochdale", "Surrounding areas"];

export default function Areas() {
  return (
    <section id="areas" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Areas we cover"
          title="Local service you can rely on"
          text="JetFresh is focused on serving local households with a dependable, professional exterior cleaning service."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {areas.map((area) => (
            <div
              key={area}
              className="rounded-2xl border border-slate-200 bg-white px-6 py-5 text-center text-base font-semibold text-slate-800 shadow-sm"
            >
              {area}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}