"use client"

import { useSession, signOut } from "next-auth/react"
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
import { ChevronUpIcon, UserIcon, SettingsIcon, LogOutIcon, CreditCardIcon, BellIcon } from "lucide-react"

function UserMenu() {
  const { data: session, status } = useSession()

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
    <SidebarMenuItem>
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
            <AvatarImage src={user?.image ?? undefined} alt={user?.name ?? ""} />
            <AvatarFallback className="bg-gradient-to-br from-primary to-[#8b5cf6] text-white text-xs font-medium">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
            <span className="truncate font-medium">{user?.name ?? "User"}</span><br />
            <span className="truncate text-[11px] text-muted-foreground/50">
              {user?.email ?? ""}
            </span>
          </div>
          <ChevronUpIcon className="ml-auto size-3.5 text-muted-foreground/40 group-data-[collapsible=icon]:hidden" />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          className="min-w-56 rounded-xl"
          side="bottom"
          align="end"
          sideOffset={4}
        >
          <DropdownMenuItem className="cursor-pointer rounded-lg">
            <UserIcon />
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer rounded-lg">
            <CreditCardIcon />
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer rounded-lg">
            <BellIcon />
            <span>Notifications</span>
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer rounded-lg">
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
