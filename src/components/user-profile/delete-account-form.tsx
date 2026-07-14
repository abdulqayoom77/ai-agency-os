"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { signOut } from "next-auth/react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { deleteAccount } from "@/lib/user-profile/actions"

function DeleteAccountForm() {
  const router = useRouter()
  const [password, setPassword] = useState("")
  const [showConfirm, setShowConfirm] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  async function handleDelete() {
    setIsDeleting(true)

    const result = await deleteAccount({ password })

    if (result.success) {
      toast.success("Account deleted")
      await signOut({ redirect: false })
      router.push("/login")
    } else {
      toast.error(result.error)
      setIsDeleting(false)
    }
  }

  return (
    <>
      <div className="space-y-2">
        <Label htmlFor="delete-password">Enter your password to confirm</Label>
        <Input
          id="delete-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          required
          minLength={8}
        />
      </div>

      <div className="flex justify-end">
        <Button
          variant="destructive"
          disabled={password.length < 8}
          onClick={() => setShowConfirm(true)}
        >
          Delete account
        </Button>
      </div>

      <ConfirmDialog
        open={showConfirm}
        onOpenChange={setShowConfirm}
        onConfirm={handleDelete}
        title="Delete account"
        description="This action is permanent and cannot be undone. All your data will be deleted."
        confirmLabel={isDeleting ? "Deleting..." : "Delete my account"}
      />
    </>
  )
}

export { DeleteAccountForm }
