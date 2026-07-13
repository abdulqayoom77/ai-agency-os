import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";
import { RegisterForm } from "@/components/auth/register-form";

export default function RegisterPage() {
  return (
    <AuthCard title="Create your account" description="Get started in under a minute">
      <div className="space-y-5">
        <RegisterForm />

        <p className="text-center text-sm text-muted-foreground/60">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-primary transition-colors hover:text-primary/80"
          >
            Sign in
          </Link>
        </p>
      </div>
    </AuthCard>
  );
}
