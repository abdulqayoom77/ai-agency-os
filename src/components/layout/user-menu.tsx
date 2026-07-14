"use client"

import { useEffect, useState } from "react"
import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { SettingsIcon, LogOutIcon } from "lucide-react"

function UserMenu() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [avatarImage, setAvatarImage] = useState<string | null>(null)

  useEffect(() => {
    if (status !== "authenticated") return
    fetch("/api/user/avatar")
      .then(r => r.json())
      .then(data => { if (data.image) setAvatarImage(data.image) })
      .catch(() => {})
  }, [status])

  if (status === "loading") {
    return (
      <SidebarMenuItem>
        <SidebarMenuButton size="lg" disabled>
          <Avatar className="size-8">
            <AvatarFallback className="bg-muted text-muted-foreground">
              ...
            </AvatarFallback>
          </Avatar>
        </SidebarMenuButton>
      </SidebarMenuItem>
    )
  }

  const user = session?.user
  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "??"

  return (
    <SidebarMenuItem className="border-t border-sidebar-border/50 pt-2 mt-1">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <SidebarMenuButton
              size="lg"
              className="cursor-pointer transition-colors duration-150 data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            />
          }
        >
          <Avatar className="size-8 ring-2 ring-sidebar-accent">
            <AvatarImage src={avatarImage ?? undefined} alt={user?.name ?? ""} />
            <AvatarFallback className="bg-gradient-to-br from-primary to-[#8b5cf6] text-white text-xs font-medium">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
            <span className="truncate font-medium">{user?.name ?? "User"}</span>
          </div>
          <SettingsIcon className="ml-auto size-3.5 text-muted-foreground/60 group-data-[collapsible=icon]:hidden" />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          className="min-w-44 rounded-xl"
          side="top"
          align="end"
          sideOffset={4}
        >
          <DropdownMenuItem
            className="cursor-pointer rounded-lg"
            onClick={() => router.push("/settings")}
          >
            <SettingsIcon />
            <span>Settings</span>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            className="cursor-pointer rounded-lg text-destructive focus:text-destructive"
            onClick={() => signOut({ callbackUrl: "/login" })}
          >
            <LogOutIcon />
            <span>Sign Out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </SidebarMenuItem>
  )
}

export { UserMenu }
