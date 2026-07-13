import { SparklesIcon, UsersIcon, FolderKanbanIcon, CheckSquareIcon } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      {/* Left brand panel */}
      <div className="relative hidden w-1/2 lg:flex lg:flex-col lg:justify-between overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-[#7c3aed] p-12 text-white">
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />
        {/* Ambient glow */}
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-white/5 blur-3xl" />

        {/* Logo */}
        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm shadow-lg shadow-black/10">
              <SparklesIcon className="h-5 w-5" />
            </div>
            <span className="text-xl font-semibold tracking-tight">AI Agency OS</span>
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 space-y-10">
          <div>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight lg:text-4xl">
              The operating system for AI-powered agencies.
            </h2>
            <p className="mt-4 text-lg text-white/70">
              Manage clients, projects, tasks, and AI workflows from one premium workspace.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm border border-white/10">
              <UsersIcon className="mb-2.5 h-5 w-5 text-white/70" />
              <p className="text-lg font-semibold">10,000+</p>
              <p className="text-xs text-white/50">Agencies</p>
            </div>
            <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm border border-white/10">
              <FolderKanbanIcon className="mb-2.5 h-5 w-5 text-white/70" />
              <p className="text-lg font-semibold">50+</p>
              <p className="text-xs text-white/50">Integrations</p>
            </div>
            <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm border border-white/10">
              <CheckSquareIcon className="mb-2.5 h-5 w-5 text-white/70" />
              <p className="text-lg font-semibold">99.9%</p>
              <p className="text-xs text-white/50">Uptime</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 text-xs text-white/40">
          &copy; {new Date().getFullYear()} AI Agency OS. All rights reserved.
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex flex-1 items-center justify-center p-4 lg:p-8">
        {children}
      </div>
    </div>
  );
}
