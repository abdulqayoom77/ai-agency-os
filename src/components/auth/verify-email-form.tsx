"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Loader2Icon, CheckIcon } from "lucide-react";
import { verifyEmail, type AuthState } from "@/lib/auth/actions";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/shared/alert";

const initialState: AuthState = { error: null, success: false };

export function VerifyEmailForm({ token }: { token: string }) {
  const [state, formAction, isPending] = useActionState(verifyEmail, initialState);

  if (state.success) {
    return (
      <div className="space-y-4">
        <Alert variant="success">
          <CheckIcon className="h-4 w-4" />
          <span>Your email has been verified successfully.</span>
        </Alert>
        <Link href="/login" className="block text-center text-sm text-muted-foreground hover:text-foreground">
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
