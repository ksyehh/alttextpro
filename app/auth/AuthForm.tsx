"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { supabaseClient } from "../../lib/supabaseClient";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { CheckCircle, XCircle, Loader2, ArrowLeft } from "lucide-react";

export function AuthForm() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState<"signup" | "signin" | null>(
    null
  );
  const [message, setMessage] = useState<string>("");
  const [error, setError] = useState<string>("");

  const emailConfirmed = searchParams.get("email_confirmed");

  const handleSignUp = async () => {
    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    setIsSubmitting("signup");
    setError("");
    setMessage("");

    const { error: signUpError } = await supabaseClient.auth.signUp({
      email,
      password,
    });

    if (signUpError) {
      setError(signUpError.message || "Sign up failed, please try again later");
    } else {
      setMessage(
        "Sign up successful. We've sent a confirmation email to your inbox. Please verify your email before logging in."
      );
    }

    setIsSubmitting(null);
  };

  const handleSignIn = async () => {
    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    setIsSubmitting("signin");
    setError("");
    setMessage("");

    const { data, error: signInError } =
      await supabaseClient.auth.signInWithPassword({
        email,
        password,
      });

    if (signInError) {
      const msg = signInError.message || "";
      if (msg.toLowerCase().includes("email not confirmed")) {
        setError("Your email has not been verified yet. Please check your inbox for the confirmation link.");
      } else if (
        msg.toLowerCase().includes("invalid login credentials") ||
        msg.toLowerCase().includes("invalid email or password")
      ) {
        setError("Invalid email or password. Please try again.");
      } else {
        setError("Sign in failed, please try again later.");
      }
    } else if (data?.user) {
      setMessage(`Welcome back! You are now signed in as ${data.user.email ?? ""}`);
      const redirect = searchParams.get("redirect");
      const safeRedirect =
        redirect?.startsWith("/") && !redirect.startsWith("//")
          ? redirect
          : "/";
      router.push(safeRedirect);
    }

    setIsSubmitting(null);
  };

  if (emailConfirmed === "true") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-4 font-sans text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <Card className="w-full max-w-md shadow-sm hover:shadow-md transition-shadow duration-200">
          <CardContent className="space-y-6">
            <div className="flex flex-col items-center text-center space-y-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-semibold tracking-tight">
                  Email Verified
                </h2>
                <p className="text-base text-zinc-500 dark:text-zinc-400">
                  Your email has been successfully verified. Your account is now activated.
                </p>
              </div>
              <Button
                size="lg"
                onClick={() => {
                  setEmail("");
                  setPassword("");
                  setError("");
                  setMessage("");
                  router.push("/auth");
                }}
                className="w-full bg-blue-600 hover:bg-blue-700 transition-colors duration-200"
              >
                Sign In
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-4 font-sans text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <Card className="w-full max-w-md shadow-sm hover:shadow-md transition-shadow duration-200">
        <CardHeader className="text-center">
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight">
              Sign In / Sign Up
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Access your account or create a new one
            </p>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {message && (
            <div className="flex items-start gap-3 rounded-md border border-green-200 bg-green-50 p-3 text-sm text-green-700 dark:border-green-800 dark:bg-green-950/60 dark:text-green-300">
              <CheckCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
              <span>{message}</span>
            </div>
          )}

          {error && (
            <div className="flex items-start gap-3 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/60 dark:text-red-300" role="alert">
              <XCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-3">
            <div className="space-y-1">
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Email
              </label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSubmitting !== null}
                placeholder="you@example.com"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Password
              </label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isSubmitting !== null}
                placeholder="At least 6 characters"
              />
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              variant="default"
              size="lg"
              onClick={handleSignUp}
              disabled={isSubmitting !== null}
              className="flex-1 bg-blue-600 hover:bg-blue-700 transition-colors duration-200"
            >
              {isSubmitting === "signup" ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing Up...
                </>
              ) : (
                "Sign Up"
              )}
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={handleSignIn}
              disabled={isSubmitting !== null}
              className="flex-1 border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors duration-200 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300 dark:hover:bg-blue-950/70"
            >
              {isSubmitting === "signin" ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing In...
                </>
              ) : (
                "Sign In"
              )}
            </Button>
          </div>

          <Button
            variant="link"
            onClick={() => router.push("/")}
            className="w-full text-center text-sm text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
          >
            <ArrowLeft className="mr-1 h-4 w-4" />
            Go Back to Home
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}