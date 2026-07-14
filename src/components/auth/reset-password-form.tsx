"use client";

import { useActionState } from "react";
import Link from "next/link";
import { useState } from "react";
import { EyeIcon, EyeOffIcon, Loader2Icon, CheckIcon } from "lucide-react";
import { resetPassword, type AuthState } from "@/lib/auth/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField, FormFieldLabel } from "@/components/shared/form-field";
import { Alert } from "@/components/shared/alert";

const initialState: AuthState = { error: null, success: false };

export function ResetPasswordForm({ token }: { token: string }) {
  const [state, formAction, isPending] = useActionState(resetPassword, initialState);
  const [showPassword, setShowPassword] = useState(false);

  if (state.success) {
    return (
      <div className="space-y-4">
        <Alert variant="success">
          <CheckIcon className="h-4 w-4" />
          <span>Your password has been reset successfully.</span>
        </Alert>
        <Link href="/login" className="block text-center text-sm text-muted-foreground hover:text-foreground">
          Sign in with your new password
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="token" value={token} />
      {state.error && <Alert variant="error">{state.error}</Alert>}
      <FormField>
        <FormFieldLabel htmlFor="password">New Password</FormFieldLabel>
        <div className="relative">
          <Input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            required
            className="pr-10"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground"
          >
            {showPassword ? <EyeOffIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />}
          </button>
        </div>
      </FormField>
      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? (
          <>
            <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
            Resetting password...
          </>
        ) : (
          "Reset password"
        )}
      </Button>
    </form>
  );
}
