"use client"

import { useState, useEffect } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2 } from "lucide-react"
import { getUserSettings, updateOrganization } from "@/lib/ai/actions/settings"

function OrganizationForm() {
  const [orgName, setOrgName] = useState("")
  const [orgSlug, setOrgSlug] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    async function load() {
      const settings = await getUserSettings()
      if (settings) {
        setOrgName(settings.organization.name)
        setOrgSlug(settings.organization.slug)
      }
      setIsLoading(false)
    }
    load()
  }, [])

  const hasChanges = orgName.trim() !== ""

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsSaving(true)

    const result = await updateOrganization(orgName)

    setIsSaving(false)

    if (result.success) {
      toast.success("Organization updated")
    } else {
      toast.error(result.error)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" />
        Loading...
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="org-name">Organization Name</Label>
          <Input
            id="org-name"
            value={orgName}
            onChange={(e) => setOrgName(e.target.value)}
            placeholder="Your organization"
            required
            minLength={2}
            maxLength={100}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="org-slug">Slug</Label>
          <Input
            id="org-slug"
            value={orgSlug}
            disabled
            className="bg-muted"
          />
          <p className="text-xs text-muted-foreground">
            Contact support to change your slug.
          </p>
        </div>
      </div>

      <div className="flex justify-end">
        <Button type="submit" disabled={isSaving || !hasChanges}>
          {isSaving ? "Saving..." : "Save changes"}
        </Button>
      </div>
    </form>
  )
}

export { OrganizationForm }
