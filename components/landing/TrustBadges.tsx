"use client";

export function TrustBadges() {
  const stats = [
    { value: "500,000+", label: "Images Processed" },
    { value: "12,000+", label: "Users" },
    { value: "4.9/5", label: "Rating" },
    { value: "ChatGPT", label: "Powered by" },
  ];

  return (
    <section className="border-y border-zinc-200 bg-white py-16 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mx-auto max-w-6xl px-2 sm:px-3 lg:px-4">
        <div className="grid grid-cols-2 gap-y-6 gap-x-0 sm:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`flex flex-col items-center gap-2 py-4 ${
                index < 2 && "border-b border-zinc-200 pb-6 sm:border-b-0 sm:pb-2"
              } ${
                index !== stats.length - 1 && "sm:border-r sm:border-zinc-200"
              } dark:border-zinc-800`}
            >
              <span className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                {stat.value}
              </span>
              <span className="text-sm font-normal text-zinc-500 dark:text-zinc-400">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}