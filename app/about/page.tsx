export default function AboutPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl px-2 sm:px-3 lg:px-4 py-8 sm:py-12">
        <div className="rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm p-6 sm:p-8">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            About Us
          </h1>
          <div className="space-y-6 mt-6">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              Making the Web More Accessible with AI
            </h2>
            <p className="text-base font-normal leading-relaxed text-zinc-900 dark:text-zinc-100">
              We believe every image deserves meaningful alt text.
            </p>
            <p className="text-base font-normal leading-relaxed text-zinc-900 dark:text-zinc-100">
              Our mission is to help creators, businesses, and developers generate high-quality, SEO-friendly, and accessible image descriptions in seconds using AI.
            </p>
            <p className="text-base font-normal leading-relaxed text-zinc-900 dark:text-zinc-100">
              Whether you&apos;re improving website accessibility, boosting search visibility, or saving time on repetitive work, our goal is to make the process simple, fast, and reliable.
            </p>
            <p className="text-base font-normal leading-relaxed text-zinc-900 dark:text-zinc-100">
              We&apos;re committed to building practical AI tools that solve real problems—so you can focus on creating great content.
            </p>
            <p className="text-base font-normal leading-relaxed text-zinc-900 dark:text-zinc-100">
              Simple. Accessible. AI-powered.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}