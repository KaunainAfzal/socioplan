import { AuthForm } from "@/features/auth/components/AuthForm";

export default async function AuthPage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <AuthForm />
    </div>
  );
}
