"use client"

import * as React from "react"
import Link from "next/link"
import { signOut } from "next-auth/react"
import { ArrowRightIcon, LockIcon, SparklesIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

/**
 * Buttons / menu items whose label starts with one of these are treated as
 * "actions" that the read-only demo doesn't perform. The database layer blocks
 * writes regardless, so this is purely the friendly front door.
 */
const ACTION_RE =
  /^(new|add|create|edit|delete|remove|upload|invite|duplicate|archive|rename|save|update|submit|confirm|generate|regenerate|summari[sz]e|draft|analy[sz]e|break ?down|run|send|import|pin|unpin|assign|mark|complete|change|connect|ask ai)\b/i

const PERKS = [
  "Add your own clients, projects and tasks",
  "Run AI workflows: summaries, breakdowns, drafts",
  "14-day free trial, no credit card required",
]

function DemoBanner() {
  return (
    <div
      data-demo-ui
      className="relative z-40 flex shrink-0 flex-wrap items-center justify-center gap-x-4 gap-y-1 bg-gradient-to-r from-primary via-[#7c3aed] to-primary px-4 py-2 text-xs text-white sm:text-sm"
    >
      <span className="flex items-center gap-2 font-medium">
        <SparklesIcon className="size-3.5" />
        You&apos;re exploring a read-only demo with sample data
      </span>
      <span className="flex items-center gap-2">
        <Link
          href="/register"
          className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-primary shadow-sm transition-transform hover:scale-[1.03]"
        >
          Create free account
          <ArrowRightIcon className="size-3" />
        </Link>
        <button
          type="button"
          onClick={() => signOut({ callbackUrl: "/" })}
          className="rounded-full px-2.5 py-1 text-xs font-medium text-white/85 underline-offset-2 hover:text-white hover:underline"
        >
          Exit demo
        </button>
      </span>
    </div>
  )
}

function DemoGuard() {
  const [blocked, setBlocked] = React.useState<string | null>(null)

  React.useEffect(() => {
    function shouldIgnore(el: Element | null) {
      return !!el?.closest("[data-demo-ui], [data-demo-allow]")
    }

    function onClick(event: MouseEvent) {
      const target = event.target as Element | null
      const el = target?.closest<HTMLElement>(
        'button, [role="menuitem"], [role="button"], a[href]'
      )
      if (!el || shouldIgnore(el)) return

      const label = (el.getAttribute("aria-label") ?? el.textContent ?? "")
        .replace(/\s+/g, " ")
        .trim()
      if (!label || !ACTION_RE.test(label)) return

      event.preventDefault()
      event.stopPropagation()
      setBlocked(label)
    }

    function onSubmit(event: SubmitEvent) {
      const form = event.target as Element | null
      if (shouldIgnore(form)) return
      event.preventDefault()
      event.stopPropagation()
      setBlocked("Save changes")
    }

    document.addEventListener("click", onClick, true)
    document.addEventListener("submit", onSubmit, true)
    return () => {
      document.removeEventListener("click", onClick, true)
      document.removeEventListener("submit", onSubmit, true)
    }
  }, [])

  return (
    <Dialog open={blocked !== null} onOpenChange={(open) => !open && setBlocked(null)}>
      <DialogContent data-demo-ui className="max-w-md">
        <DialogHeader className="items-center text-center sm:items-start sm:text-left">
          <span className="mb-1 flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/25 to-primary/5 text-primary ring-1 ring-primary/30">
            <LockIcon className="size-5" />
          </span>
          <DialogTitle>Create a free account to continue</DialogTitle>
          <DialogDescription>
            {blocked ? (
              <>
                <span className="font-medium text-foreground">&ldquo;{blocked}&rdquo;</span>
                {" "}is turned off in the demo. Sign up and you&apos;ll get your own workspace:
              </>
            ) : null}
          </DialogDescription>
        </DialogHeader>

        <ul className="space-y-2.5 text-sm text-muted-foreground">
          {PERKS.map((perk) => (
            <li key={perk} className="flex items-start gap-2.5">
              <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                <SparklesIcon className="size-2.5" />
              </span>
              {perk}
            </li>
          ))}
        </ul>

        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="ghost" onClick={() => setBlocked(null)}>
            Keep exploring
          </Button>
          <Button
            className="gap-2"
            nativeButton={false}
            render={<Link href="/register" />}
          >
            Create free account
            <ArrowRightIcon className="size-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export { DemoBanner, DemoGuard }
