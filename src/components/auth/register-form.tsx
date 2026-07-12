"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { register, type AuthState } from "@/lib/auth/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField, FormFieldLabel } from "@/components/shared/form-field";
import { Alert } from "@/components/shared/alert";

export function RegisterForm() {
  const [state, setState] = useState<AuthState>({ error: null, success: false });
  const [isPending, setIsPending] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsPending(true);

    const formData = new FormData(e.currentTarget);
    const result = await register({ error: null, success: false }, formData);

    if (result.error) {
      setState(result);
      setIsPending(false);
      return;
    }

    const signInResult = await signIn("credentials", {
      email: formData.get("email") as string,
      password: formData.get("password") as string,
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
      </FormField>
      <FormField>
        <FormFieldLabel htmlFor="email">Email</FormFieldLabel>
        <Input id="email" name="email" type="email" placeholder="you@example.com" required />
      </FormField>
      <FormField>
        <FormFieldLabel htmlFor="password">Password</FormFieldLabel>
        <Input id="password" name="password" type="password" placeholder="••••••••" required minLength={8} />
      </FormField>
      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? "Creating account..." : "Create account"}
      </Button>
    </form>
  );
}
