"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Loader2, Save, User, Building2 } from "lucide-react"
import {
  getUserSettings,
  updateProfile,
  updateOrganization,
  type UserSettings,
} from "@/lib/ai/actions/settings"

export function AISettings() {
  const [settings, setSettings] = useState<UserSettings | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [profileName, setProfileName] = useState("")
  const [orgName, setOrgName] = useState("")
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  useEffect(() => {
    const loadSettings = async () => {
      const data = await getUserSettings()
      if (data) {
        setSettings(data)
        setProfileName(data.profile.name)
        setOrgName(data.organization.name)
      }
      setIsLoading(false)
    }
    loadSettings()
  }, [])

  const handleSaveProfile = async () => {
    setIsSaving(true)
    setMessage(null)
    try {
      const result = await updateProfile(profileName)
      if (result.success) {
        setMessage({ type: "success", text: "Profile updated" })
        setSettings((prev) =>
          prev
            ? { ...prev, profile: { ...prev.profile, name: result.data.name } }
            : null
        )
      } else {
        setMessage({ type: "error", text: result.error })
      }
    } finally {
      setIsSaving(false)
    }
  }

  const handleSaveOrganization = async () => {
    setIsSaving(true)
    setMessage(null)
    try {
      const result = await updateOrganization(orgName)
      if (result.success) {
        setMessage({ type: "success", text: "Organization updated" })
        setSettings((prev) =>
          prev
            ? {
                ...prev,
                organization: { ...prev.organization, name: result.data.name },
              }
            : null
        )
      } else {
        setMessage({ type: "error", text: result.error })
      }
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-8">
          <Loader2 className="h-6 w-6 animate-spin" />
        </CardContent>
      </Card>
    )
  }

  if (!settings) {
    return (
      <Card>
        <CardContent className="py-8 text-center text-muted-foreground">
          Failed to load settings
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {message && (
        <div
          className={`rounded-md p-3 text-sm ${
            message.type === "success"
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {message.text}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Profile
          </CardTitle>
          <CardDescription>Manage your personal information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="profile-name">Name</Label>
            <Input
              id="profile-name"
              value={profileName}
              onChange={(e) => setProfileName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="profile-email">Email</Label>
            <Input
              id="profile-email"
              value={settings.profile.email}
              disabled
            />
          </div>
          <div className="text-xs text-muted-foreground">
            Member since {new Date(settings.profile.createdAt).toLocaleDateString()}
          </div>
          <Button onClick={handleSaveProfile} disabled={isSaving}>
            {isSaving ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Save className="mr-2 h-4 w-4" />
            )}
            Save Profile
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Organization
          </CardTitle>
          <CardDescription>Manage your workspace settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="org-name">Organization Name</Label>
            <Input
              id="org-name"
              value={orgName}
              onChange={(e) => setOrgName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label>Slug</Label>
            <Input value={settings.organization.slug} disabled />
          </div>
          <div className="text-xs text-muted-foreground">
            Created {new Date(settings.organization.createdAt).toLocaleDateString()}
          </div>
          <Button onClick={handleSaveOrganization} disabled={isSaving}>
            {isSaving ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Save className="mr-2 h-4 w-4" />
            )}
            Save Organization
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Membership</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm">
            <div>Role: {settings.membership.role}</div>
            <div>Joined: {new Date(settings.membership.joinedAt).toLocaleDateString()}</div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
