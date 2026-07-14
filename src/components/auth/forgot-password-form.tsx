"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Loader2Icon, CheckIcon } from "lucide-react";
import { requestPasswordReset, type AuthState } from "@/lib/auth/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField, FormFieldLabel } from "@/components/shared/form-field";
import { Alert } from "@/components/shared/alert";

const initialState: AuthState = { error: null, success: false };

export function ForgotPasswordForm() {
  const [state, formAction, isPending] = useActionState(requestPasswordReset, initialState);

  if (state.success) {
    return (
      <div className="space-y-4">
        <Alert variant="success">
          <CheckIcon className="h-4 w-4" />
          <span>If an account exists with that email, you&apos;ll receive a password reset link shortly.</span>
        </Alert>
        <Link href="/login" className="block text-center text-sm text-muted-foreground hover:text-foreground">
          Back to sign in
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      {state.error && <Alert variant="error">{state.error}</Alert>}
      <FormField>
        <FormFieldLabel htmlFor="email">Email</FormFieldLabel>
        <Input id="email" name="email" type="email" placeholder="you@example.com" required />
      </FormField>
      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? (
          <>
            <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
            Sending reset link...
          </>
        ) : (
          "Send reset link"
        )}
      </Button>
      <Link href="/login" className="block text-center text-sm text-muted-foreground hover:text-foreground">
        Back to sign in
      </Link>
    </form>
  );
}
