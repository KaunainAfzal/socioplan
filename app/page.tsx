import React, { Suspense } from "react";
import AuthButton from "@/features/auth/components/AuthButton";
import { Spinner } from "@/components/ui/spinner";

export default function HomePage() {
  return (
    <div>
      <h1>Home Page</h1>
      <Suspense fallback={<Spinner />}>
        <AuthButton />
      </Suspense>
    </div>
  );
}
