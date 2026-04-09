import Container from "@/components/container";

const trustItems = [
  "Monthly plans available",
  "Local service across OL10 & BB4",
  "Reliable, simple booking",
  "One-off and regular cleans",
];

export default function TrustBar() {
  return (
    <section className="border-y border-slate-200 bg-slate-50">
      <Container className="py-5">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm"
            >
              {item}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}