import Container from "@/components/container";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-8 text-white">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="JetFresh"
              className="h-9 w-auto object-contain"
            />
            <div>
              <p className="text-lg font-bold text-white">JetFresh</p>
              <p className="mt-1 text-sm text-slate-400">
                Bin cleaning and exterior cleaning for local homes.
              </p>
            </div>
          </div>

          <div className="text-sm text-slate-400">
            Serving OL10, BB4 and surrounding areas
          </div>
        </div>
      </Container>
    </footer>
  );
}