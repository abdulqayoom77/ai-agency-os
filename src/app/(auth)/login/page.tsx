import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";
import { LoginForm } from "@/components/auth/login-form";
import { GitHubButton } from "@/components/auth/github-button";
import { Alert } from "@/components/shared/alert";

const errorMessages: Record<string, string> = {
  CredentialsSignin: "Invalid email or password.",
  OAuthAccountNotLinked: "This email is already associated with another provider.",
  OAuthDenied: "Access was denied. Please try again.",
  Default: "An error occurred. Please try again.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const errorMessage = error ? errorMessages[error] ?? errorMessages.Default : null;

  return (
    <AuthCard title="Welcome back" description="Sign in to your workspace">
      <div className="space-y-5">
        {errorMessage && (
          <Alert variant="error">{errorMessage}</Alert>
        )}

        <GitHubButton />

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-border/50" />
          </div>
          <div className="relative flex justify-center">
            <span className="bg-background px-3 text-xs text-muted-foreground/50">
              or continue with email
            </span>
          </div>
        </div>

        <LoginForm />

        <p className="text-center text-sm text-muted-foreground/60">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-medium text-primary transition-colors hover:text-primary/80"
          >
            Get started
          </Link>
        </p>
      </div>
    </AuthCard>
  );
}
