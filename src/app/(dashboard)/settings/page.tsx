import { getUserProfile } from "@/lib/user-profile/actions"
import { PageContainer } from "@/components/shared/page-container"
import { ProfileForm } from "@/components/user-profile/profile-form"
import { PasswordForm } from "@/components/user-profile/password-form"
import { DeleteAccountForm } from "@/components/user-profile/delete-account-form"
import { OrganizationForm } from "@/components/user-profile/organization-form"

export default async function SettingsPage() {
  const result = await getUserProfile()

  if (!result.success) {
    return (
      <PageContainer>
        <div className="text-sm text-muted-foreground">Failed to load profile.</div>
      </PageContainer>
    )
  }

  const user = result.data

  return (
    <PageContainer>
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your account settings and preferences.</p>
      </div>

      <div className="space-y-8">
        {/* Profile */}
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold">Profile</h2>
            <p className="text-sm text-muted-foreground">Update your personal information.</p>
          </div>
          <div className="rounded-xl border border-border/50 bg-card p-6">
            <ProfileForm
              name={user.name}
              email={user.email}
              image={user.image}
            />
          </div>
        </section>

        {/* Organization */}
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold">Organization</h2>
            <p className="text-sm text-muted-foreground">Manage your workspace settings.</p>
          </div>
          <div className="rounded-xl border border-border/50 bg-card p-6">
            <OrganizationForm />
          </div>
        </section>

        {/* Password */}
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold">Change Password</h2>
            <p className="text-sm text-muted-foreground">Update your password to keep your account secure.</p>
          </div>
          <div className="rounded-xl border border-border/50 bg-card p-6">
            <PasswordForm />
          </div>
        </section>

        {/* Danger Zone */}
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-destructive">Danger Zone</h2>
            <p className="text-sm text-muted-foreground">Permanently delete your account and all associated data.</p>
          </div>
          <div className="rounded-xl border border-destructive/20 bg-card p-6">
            <DeleteAccountForm />
          </div>
        </section>
      </div>
    </PageContainer>
  )
}
