import { Suspense } from "react";
import { AuthForm } from "./AuthForm";

const shell =
  "flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-4 font-sans text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100";
const card =
  "w-full max-w-md rounded-xl bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md dark:bg-zinc-900";

function AuthFallback() {
  return (
    <div className={shell}>
      <div className={card}>
        <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
          Loading...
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