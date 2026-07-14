import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";
import { VerifyEmailForm } from "@/components/auth/verify-email-form";

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  if (!token) {
    return (
      <AuthCard title="Invalid link" description="This verification link is invalid or missing.">
        <Link href="/verify-email/pending" className="block text-center text-sm text-muted-foreground hover:text-foreground">
          Go to pending verification
        </Link>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Verify your email"
      description="Click below to verify your email address."
    >
      <VerifyEmailForm token={token} />
    </AuthCard>
  );
}
