"use client";

export function CTA({ hideCta = false }: { hideCta?: boolean }) {
  const handleScroll = () => {
    const element = document.getElementById("upload");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-blue-500">
      <div className="mx-auto max-w-6xl px-2 sm:px-3 lg:px-4">
        <div className="flex flex-col items-center justify-center gap-6 text-center">
          <h2 className="text-5xl font-bold tracking-tight text-white">
            Make Every Image Visible to AI
          </h2>
          <p className="text-base font-normal leading-relaxed text-blue-100">
            Start for free. No credit card required.
          </p>
          {!hideCta && (
            <button
              onClick={handleScroll}
              className="rounded-lg bg-white px-8 py-4 text-base font-semibold text-blue-600 transition-colors hover:bg-blue-50"
            >
              Get Started Free
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
