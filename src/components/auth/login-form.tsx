"use client";

import { useState, useActionState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { EyeIcon, EyeOffIcon, Loader2Icon, CheckIcon } from "lucide-react";
import { loginSchema } from "@/lib/validations/auth";
import { checkEmailStatus, validateLogin, resendVerificationEmail, type AuthState } from "@/lib/auth/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField, FormFieldLabel, FormFieldError } from "@/components/shared/form-field";
import { Alert } from "@/components/shared/alert";
import Link from "next/link";

const initialResendState: AuthState = { error: null, success: false };

export function LoginForm() {
  const [error, setError] = useState<string | null>(null);
  const [unverifiedEmail, setUnverifiedEmail] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [resendState, resendFormAction, resendPending] = useActionState(resendVerificationEmail, initialResendState);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setUnverifiedEmail(null);
    setFieldErrors({});

    const formData = new FormData(e.currentTarget);
    const parsed = loginSchema.safeParse({
      email: formData.get("email"),
      password: formData.get("password"),
    });

    if (!parsed.success) {
      const errors: { email?: string; password?: string } = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as string;
        if (field === "email") errors.email = issue.message;
        if (field === "password") errors.password = issue.message;
      }
      setFieldErrors(errors);
      return;
    }

    setIsPending(true);

    const status = await checkEmailStatus(parsed.data.email);

    if (!status.exists) {
      setIsPending(false);
      setError("No account found with this email.");
      return;
    }

    if (!status.verified) {
      setIsPending(false);
      setUnverifiedEmail(parsed.data.email);
      return;
    }

    const login = await validateLogin(parsed.data.email, parsed.data.password);

    if (!login.valid) {
      setIsPending(false);
      setError("Invalid password. Please try again.");
      return;
    }

    try {
      await signIn("credentials", {
        email: parsed.data.email,
        password: parsed.data.password,
        redirect: false,
      });
    } catch {
      // signIn may throw but session is created
    }

    setIsPending(false);
    router.push("/dashboard");
  }

  function handleResend() {
    if (!unverifiedEmail) return;
    const fd = new FormData();
    fd.set("email", unverifiedEmail);
    resendFormAction(fd);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <Alert variant="error">{error}</Alert>}

      {unverifiedEmail && !resendState.success && (
        <Alert variant="warning" className="space-y-2">
          <div>
            <p className="font-medium">Please verify your email before signing in.</p>
            <p className="mt-1 text-xs opacity-80">
              We sent a verification link to <span className="font-medium">{unverifiedEmail}</span>.
            </p>
          </div>
          <button
            type="button"
            onClick={handleResend}
            disabled={resendPending}
            className="text-xs font-medium underline underline-offset-2 opacity-80 hover:opacity-100 disabled:opacity-50"
          >
            {resendPending ? "Sending..." : "Resend verification email"}
          </button>
        </Alert>
      )}

      {unverifiedEmail && resendState.success && (
        <Alert variant="success" className="flex items-center gap-2">
          <CheckIcon className="h-4 w-4 shrink-0" />
          <span>Verification email sent! Check your inbox.</span>
        </Alert>
      )}

      <FormField>
        <FormFieldLabel htmlFor="email">Email</FormFieldLabel>
        <Input id="email" name="email" type="email" placeholder="you@example.com" required />
        {fieldErrors.email && <FormFieldError>{fieldErrors.email}</FormFieldError>}
      </FormField>
      <FormField>
        <FormFieldLabel htmlFor="password">Password</FormFieldLabel>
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
        <div className="flex justify-end">
          <Link href="/forgot-password" className="text-xs text-muted-foreground hover:text-foreground">
            Forgot password?
          </Link>
        </div>
        {fieldErrors.password && <FormFieldError>{fieldErrors.password}</FormFieldError>}
      </FormField>

      <Button type="submit" className="w-full" disabled={isPending || resendPending}>
        {isPending ? (
          <>
            <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
            Signing in...
          </>
        ) : (
          "Sign in"
        )}
      </Button>
    </form>
  );
}
