import { isAuthenticated } from "@/services/betterAuth/auth-server";
import { redirect } from "next/navigation";

export async function requireUnauthenticated(redirectTo = "/home") {
  const authenticated = await isAuthenticated();

  if (authenticated) {
    redirect(redirectTo);
  }
}

export async function requireAuthenticated(redirectTo = "/auth") {
  const authenticated = await isAuthenticated();

  if (!authenticated) {
    redirect(redirectTo);
  }
}
