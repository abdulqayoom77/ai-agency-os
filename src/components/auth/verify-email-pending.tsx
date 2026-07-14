"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import { Loader2Icon, CheckIcon } from "lucide-react";
import { resendVerificationEmail, type AuthState } from "@/lib/auth/actions";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/shared/alert";

const initialState: AuthState = { error: null, success: false };

export function VerifyEmailPending({ email }: { email: string }) {
  const [state, formAction, isPending] = useActionState(resendVerificationEmail, initialState);

  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center">
        <h2 className="text-2xl font-semibold tracking-tight">Check your email</h2>
        <p className="text-sm text-muted-foreground/70">
          We sent a verification link to <span className="font-medium text-foreground">{email}</span>.
          Click the link to verify your account.
        </p>
      </div>

      {state.success && (
        <Alert variant="success">
          <CheckIcon className="h-4 w-4" />
          <span>A new verification email has been sent.</span>
        </Alert>
      )}

      {state.error && <Alert variant="error">{state.error}</Alert>}

      <form action={formAction} className="space-y-4">
        <input type="hidden" name="email" value={email} />
        <Button type="submit" variant="outline" className="w-full" disabled={isPending}>
          {isPending ? (
            <>
              <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            "Resend verification email"
          )}
        </Button>
      </form>

      <Link href="/login" className="block text-center text-sm text-muted-foreground hover:text-foreground">
        Back to sign in
      </Link>
      <button
        type="button"
        onClick={() => signOut({ callbackUrl: "/login" })}
        className="block w-full text-center text-sm text-muted-foreground hover:text-foreground"
      >
        Sign out
      </button>
    </div>
  );
}
