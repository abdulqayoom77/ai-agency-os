import type { Metadata } from "next"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: "AI Agency OS — The Operating System for AI-Powered Agencies",
  description:
    "Manage clients, projects, tasks, and AI workflows from one premium workspace. Built for modern agencies.",
  openGraph: {
    title: "AI Agency OS",
    description: "The operating system for AI-powered agencies.",
    url: siteConfig.url,
    siteName: "AI Agency OS",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
}

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
