import { Suspense } from "react";
import { AuthForm } from "./AuthForm";

const shell =
  "flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100/80 px-4 font-sans text-zinc-950 dark:from-blue-950/40 dark:via-black dark:to-blue-900/30 dark:text-zinc-50";
const card =
  "w-full max-w-md space-y-6 rounded-xl bg-white/70 p-6 shadow-sm backdrop-blur-sm dark:bg-zinc-900/70";

function AuthFallback() {
  return (
    <div className={shell}>
      <div className={card}>
        <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
          加载中…
        </p>
      </div>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense fallback={<AuthFallback />}>
      <AuthForm />
    </Suspense>
  );
}
