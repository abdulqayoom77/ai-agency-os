const avatarColors = [
  "from-blue-500 to-blue-600",
  "from-violet-500 to-violet-600",
  "from-emerald-500 to-emerald-600",
  "from-amber-500 to-amber-600",
  "from-rose-500 to-rose-600",
  "from-cyan-500 to-cyan-600",
  "from-pink-500 to-pink-600",
  "from-indigo-500 to-indigo-600",
]

function getClientInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

function getClientColor(name: string): string {
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return avatarColors[Math.abs(hash) % avatarColors.length]
}

function ClientAvatar({ name, size = "md" }: { name: string; size?: "sm" | "md" }) {
  const initials = getClientInitials(name)
  const color = getClientColor(name)

  const sizeClasses = {
    sm: "size-7 text-[10px]",
    md: "size-9 text-xs",
  }

  return (
    <div
      className={`flex ${sizeClasses[size]} shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${color} font-medium text-white`}
    >
      {initials}
    </div>
  )
}

export { ClientAvatar, getClientInitials, getClientColor }
