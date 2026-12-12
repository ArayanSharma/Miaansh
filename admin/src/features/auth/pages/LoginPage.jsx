import { ShieldCheck } from "lucide-react";

import { LoginForm } from "../components/LoginForm";

export default function LoginPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
          Welcome back
        </h1>

        <p className="text-sm text-muted-foreground">
          Sign in to access your admin dashboard.
        </p>
      </header>

      <LoginForm />

      <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
        <ShieldCheck className="size-4 text-teal-700" />
        Secure Admin Portal
      </div>
    </div>
  );
}
