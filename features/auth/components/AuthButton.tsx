"use client";
import { authClient } from "@/services/betterAuth/auth-client";
import { Button } from "@/components/ui/button";

export default function AuthButton() {
  const {
    data: session,
    isPending, //loading state
    error, //error object
  } = authClient.useSession();
  console.log(session);
  console.log(isPending);
  console.log(error);

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  if (isPending) {
    return <Button disabled>Loading...</Button>;
  }

  if (session) {
    return <Button onClick={() => authClient.signOut()}>Sign out</Button>;
  }

  return (
    <Button onClick={() => authClient.signIn.social({ provider: "google" })}>
      Sign in
    </Button>
  );
}
