import { AuthCard } from "@/components/auth/auth-card";
import { VerifyEmailPending } from "@/components/auth/verify-email-pending";

export default async function VerifyEmailPendingPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const { email } = await searchParams;

  return (
    <AuthCard
      title="Verify your email"
      description="We've sent a verification link to your email."
    >
      <VerifyEmailPending email={email ?? ""} />
    </AuthCard>
  );
}
