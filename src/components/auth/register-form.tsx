"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { EyeIcon, EyeOffIcon, Loader2Icon } from "lucide-react";
import { register, type AuthState } from "@/lib/auth/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField, FormFieldLabel, FormFieldError } from "@/components/shared/form-field";
import { Alert } from "@/components/shared/alert";

function getPasswordStrength(password: string): { score: number; label: string; color: string } {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 1) return { score, label: "Weak", color: "bg-destructive" };
  if (score <= 2) return { score, label: "Fair", color: "bg-warning" };
  if (score <= 3) return { score, label: "Good", color: "bg-info" };
  return { score, label: "Strong", color: "bg-success" };
}

export function RegisterForm() {
  const [state, setState] = useState<AuthState>({ error: null, success: false });
  const [isPending, setIsPending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; email?: string; password?: string; confirmPassword?: string }>({});
  const router = useRouter();

  const passwordStrength = getPasswordStrength(password);
  const passwordsMatch = confirmPassword.length > 0 && password === confirmPassword;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState({ error: null, success: false });
    setFieldErrors({});

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const pw = formData.get("password") as string;
    const confirm = confirmPassword;

    const errors: typeof fieldErrors = {};
    if (!name || name.length < 2) errors.name = "Name must be at least 2 characters.";
    if (!email) errors.email = "Email is required.";
    if (pw.length < 8) errors.password = "Password must be at least 8 characters.";
    if (pw !== confirm) errors.confirmPassword = "Passwords do not match.";

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setIsPending(true);

    const result = await register({ error: null, success: false }, formData);

    if (result.error) {
      setState(result);
      setIsPending(false);
      return;
    }

    const signInResult = await signIn("credentials", {
      email,
      password: pw,
      redirect: false,
    });

    setIsPending(false);

    if (signInResult?.error) {
      setState({ error: "Account created but sign-in failed. Please log in.", success: false });
      return;
    }

    router.push("/dashboard");
  }

  if (state.success) {
    return (
      <div className="space-y-4 text-center">
        <Alert variant="success">Account created. Check your email to verify your account.</Alert>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {state.error && <Alert variant="error">{state.error}</Alert>}
      <FormField>
        <FormFieldLabel htmlFor="name">Name</FormFieldLabel>
        <Input id="name" name="name" placeholder="Your name" required />
        {fieldErrors.name && <FormFieldError>{fieldErrors.name}</FormFieldError>}
      </FormField>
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
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
        {password.length > 0 && (
          <div className="space-y-1">
            <div className="flex gap-1">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`h-1 flex-1 rounded-full transition-colors ${
                    i <= passwordStrength.score ? passwordStrength.color : "bg-muted"
                  }`}
                />
              ))}
            </div>
            <p className="text-xs text-muted-foreground">{passwordStrength.label}</p>
          </div>
        )}
        {fieldErrors.password && <FormFieldError>{fieldErrors.password}</FormFieldError>}
      </FormField>
      <FormField>
        <FormFieldLabel htmlFor="confirmPassword">Confirm Password</FormFieldLabel>
        <Input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          placeholder="••••••••"
          required
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        {confirmPassword.length > 0 && !passwordsMatch && (
          <p className="text-xs text-destructive">Passwords do not match</p>
        )}
        {fieldErrors.confirmPassword && <FormFieldError>{fieldErrors.confirmPassword}</FormFieldError>}
      </FormField>
      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? (
          <>
            <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
            Creating account...
          </>
        ) : (
          "Create account"
        )}
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        By creating an account, you agree to our{" "}
        <a href="#" className="text-primary hover:underline">Terms of Service</a>
        {" "}and{" "}
        <a href="#" className="text-primary hover:underline">Privacy Policy</a>.
      </p>
    </form>
  );
}
