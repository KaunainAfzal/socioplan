"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/services/betterAuth/auth-client";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type AuthFormProps = {
  callbackURL?: string;
  className?: string;
};

export function AuthForm({ callbackURL = "/home", className }: AuthFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSignInWithGoogle() {
    setError(null);
    setIsLoading(true);

    const { data, error: signInError } = await authClient.signIn.social({
      provider: "google",
    });

    if (signInError) {
      setError(signInError.message ?? "Sign in failed.");
      setIsLoading(false);
      return;
    }

    if (data?.url) {
      window.location.href = data.url;
      return;
    }

    router.push(callbackURL);
    router.refresh();
    setIsLoading(false);
  }

  return (
    <div className={cn("flex flex-col gap-4 w-full max-w-sm", className)}>
      {error && (
        <p className="text-xs text-destructive font-medium" role="alert">
          {error}
        </p>
      )}

      <Button
        type="button"
        onClick={handleSignInWithGoogle}
        disabled={isLoading}
        className="w-full"
      >
        {isLoading ? "Redirecting…" : "Sign in with Google"}
      </Button>
    </div>
  );
}
