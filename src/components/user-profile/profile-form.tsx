"use client"

import { useState } from "react"
import { useSession } from "next-auth/react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AvatarUpload } from "@/components/user-profile/avatar-upload"
import { updateUserProfile } from "@/lib/user-profile/actions"

function ProfileForm({
  name,
  email,
  image,
}: {
  name: string | null
  email: string | null
  image: string | null
}) {
  const { update } = useSession()
  const [formName, setFormName] = useState(name ?? "")
  const [formEmail, setFormEmail] = useState(email ?? "")
  const [formImage, setFormImage] = useState<string | null>(image)
  const [isSaving, setIsSaving] = useState(false)

  const hasChanges =
    formName !== (name ?? "") ||
    formEmail !== (email ?? "") ||
    formImage !== image

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsSaving(true)

    const result = await updateUserProfile({
      name: formName,
      email: formEmail,
      image: formImage ?? undefined,
    })

    setIsSaving(false)

    if (result.success) {
      await update()
      if (result.data.emailChanged) {
        toast.success("Profile updated. Please verify your new email address.")
      } else {
        toast.success("Profile updated")
      }
    } else {
      toast.error(result.error)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <AvatarUpload
        name={formName}
        image={formImage}
        onImageChange={setFormImage}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="profile-name">Name</Label>
          <Input
            id="profile-name"
            value={formName}
            onChange={(e) => setFormName(e.target.value)}
            placeholder="Your name"
            required
            minLength={2}
            maxLength={100}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="profile-email">Email</Label>
          <Input
            id="profile-email"
            type="email"
            value={formEmail}
            onChange={(e) => setFormEmail(e.target.value)}
            placeholder="your@email.com"
            required
          />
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

export { ProfileForm }
