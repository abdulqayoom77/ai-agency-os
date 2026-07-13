import { siteConfig } from "@/config/site";
import { SparklesIcon } from "lucide-react";

export function AuthCard({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="w-full max-w-md space-y-8">
      {/* Mobile logo */}
      <div className="flex items-center gap-2.5 lg:hidden">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-[#8b5cf6] text-white shadow-md shadow-primary/25">
          <SparklesIcon className="h-4 w-4" />
        </div>
        <span className="text-lg font-semibold tracking-tight">{siteConfig.name}</span>
      </div>

      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground lg:text-3xl">
          {title}
        </h1>
        {description && (
          <p className="text-sm text-muted-foreground/70">{description}</p>
        )}
      </div>

      {/* Form content */}
      {children}
    </div>
  );
}
