"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Loader2Icon, MailIcon } from "lucide-react";
import { requestPasswordReset, type AuthState } from "@/lib/auth/actions";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField, FormFieldLabel } from "@/components/shared/form-field";
import { Alert } from "@/components/shared/alert";
import { cn } from "@/lib/utils";

const initialState: AuthState = { error: null, success: false };

export function ForgotPasswordForm() {
  const [state, formAction, isPending] = useActionState(requestPasswordReset, initialState);

  if (state.success) {
    return (
      <div className="flex flex-col items-center text-center">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          <MailIcon className="h-8 w-8 text-primary" />
        </div>
        <h2 className="text-xl font-semibold text-foreground">Check your email</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          We&apos;ve sent a password reset link to your email address. Click the link in the email to reset your password.
        </p>
        <p className="mt-3 text-xs text-muted-foreground/60">
          Didn&apos;t receive the email? Check your spam folder or try again.
        </p>
        <Link href="/login" className={cn(buttonVariants({ variant: "outline" }), "mt-6 w-full")}>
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
