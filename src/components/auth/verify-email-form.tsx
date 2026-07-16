"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Loader2Icon, CheckCircle2Icon } from "lucide-react";
import { verifyEmail, type AuthState } from "@/lib/auth/actions";
import { Button, buttonVariants } from "@/components/ui/button";
import { Alert } from "@/components/shared/alert";
import { cn } from "@/lib/utils";

const initialState: AuthState = { error: null, success: false };

export function VerifyEmailForm({ token }: { token: string }) {
  const [state, formAction, isPending] = useActionState(verifyEmail, initialState);

  if (state.success) {
    return (
      <div className="flex flex-col items-center text-center">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle2Icon className="h-8 w-8 text-primary" />
        </div>
        <h2 className="text-xl font-semibold text-foreground">Email verified</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Your email has been verified successfully. You can now access all features of your account.
        </p>
        <Link href="/login" className={cn(buttonVariants(), "mt-6 w-full")}>
          Sign in to your account
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="token" value={token} />
      {state.error && <Alert variant="error">{state.error}</Alert>}
      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? (
          <>
            <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
            Verifying...
          </>
        ) : (
          "Verify email"
        )}
      </Button>
    </form>
  );
}
