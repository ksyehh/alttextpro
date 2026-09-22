"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "./AuthContext";
import { Button } from "@/components/ui/button";
import { Sparkles, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useScenario } from "./test-scenarios/use-scenario";

export function HeaderBar() {
  const { user, isLoading, signOut } = useAuth();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const s = useScenario();
  const r = s.render ?? {};
  const showPricing = r.skipPricingLink !== true;

  const handleSignOut = async () => {
    await signOut();
    setMobileMenuOpen(false);
  };

  const navItems = user
    ? [
        { href: "/dashboard", label: "Dashboard" },
        ...(showPricing ? [{ href: "/pricing", label: "Pricing" }] : []),
      ]
    : showPricing
      ? [{ href: "/pricing", label: "Pricing" }]
      : [];

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 py-4 text-base text-zinc-800 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-100">
      <nav className="hidden md:flex items-center justify-between mx-auto max-w-6xl px-2 sm:px-3 lg:px-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-semibold text-lg tracking-tight"
        >
          <Sparkles className="w-6 h-6 text-blue-600" />
          <span>AltTextPro</span>
        </Link>

        <div className="flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-zinc-600 hover:text-zinc-900 transition-colors duration-200 dark:text-zinc-400 dark:hover:text-zinc-100",
                pathname === item.href && "text-blue-600 dark:text-blue-400"
              )}
            >
              {item.label}
            </Link>
          ))}

          {isLoading ? (
            <span className="text-sm text-zinc-500 dark:text-zinc-400">
              Loading...
            </span>
          ) : user ? (
            <Button variant="outline" onClick={handleSignOut}>
              Sign Out
            </Button>
          ) : (
            <Link href="/auth">
              <Button>Log in / Sign up</Button>
            </Link>
          )}
        </div>
      </nav>

      <nav className="md:hidden flex items-center justify-between mx-auto max-w-6xl px-2 sm:px-3 lg:px-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-semibold text-lg tracking-tight"
        >
          <Sparkles className="w-6 h-6 text-blue-600" />
          <span>AltTextPro</span>
        </Link>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-md hover:bg-zinc-100 transition-colors dark:hover:bg-zinc-800"
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden mt-2 pb-2 border-t border-zinc-200 dark:border-zinc-800 pt-3">
          <div className="mx-auto max-w-6xl px-2 sm:px-3 lg:px-4">
            <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "px-2 py-1.5 text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 rounded-md transition-colors dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800",
                  pathname === item.href && "text-blue-600 dark:text-blue-400"
                )}
              >
                {item.label}
              </Link>
            ))}

            {!isLoading && (
              <div className="flex flex-col gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                {user ? (
                  <Button
                    variant="outline"
                    onClick={handleSignOut}
                    className="w-full"
                  >
                    Sign Out
                  </Button>
                ) : (
                  <Link href="/auth" className="w-full">
                    <Button className="w-full">Log in / Sign up</Button>
                  </Link>
                )}
              </div>
            )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
