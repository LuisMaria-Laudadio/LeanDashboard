"use client"

import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  User,
  CreditCard,
  Settings,
  HelpCircle,
  LogOut,
  MessageSquare,
  Shield,
  ChevronDown,
} from "lucide-react"

interface UserMenuProps {
  user: {
    email: string
    fullName?: string
    avatarUrl?: string
    subscriptionPlan?: string
  }
  onOpenChat?: () => void
}

const planColors: Record<string, string> = {
  free: "bg-muted text-muted-foreground",
  basic: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  pro: "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
  enterprise: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300",
}

const planNames: Record<string, string> = {
  free: "Gratis",
  basic: "Básico",
  pro: "Pro",
  enterprise: "Enterprise",
}

export function UserMenu({ user, onOpenChat }: UserMenuProps) {
  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/auth/login")
    router.refresh()
  }

  const initials = user.fullName
    ? user.fullName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : user.email.slice(0, 2).toUpperCase()

  const plan = user.subscriptionPlan || "free"

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="flex items-center gap-2 px-2">
          <Avatar className="h-8 w-8">
            <AvatarImage src={user.avatarUrl} />
            <AvatarFallback className="text-xs">{initials}</AvatarFallback>
          </Avatar>
          <div className="hidden md:flex flex-col items-start">
            <span className="text-sm font-medium">
              {user.fullName || user.email.split("@")[0]}
            </span>
            <Badge variant="secondary" className={`text-[10px] px-1.5 py-0 ${planColors[plan]}`}>
              {planNames[plan]}
            </Badge>
          </div>
          <ChevronDown className="h-4 w-4 text-muted-foreground hidden md:block" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>
          <div className="flex flex-col">
            <span>{user.fullName || "Mi Cuenta"}</span>
            <span className="text-xs font-normal text-muted-foreground">
              {user.email}
            </span>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => router.push("/settings/profile")}>
          <User className="mr-2 h-4 w-4" />
          Mi Perfil
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => router.push("/subscription")}>
          <CreditCard className="mr-2 h-4 w-4" />
          Suscripción
          <Badge variant="secondary" className={`ml-auto text-[10px] px-1.5 py-0 ${planColors[plan]}`}>
            {planNames[plan]}
          </Badge>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => router.push("/settings")}>
          <Settings className="mr-2 h-4 w-4" />
          Configuración
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={onOpenChat}>
          <MessageSquare className="mr-2 h-4 w-4" />
          Chat con Leena
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => router.push("/support")}>
          <HelpCircle className="mr-2 h-4 w-4" />
          Soporte
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout} className="text-destructive focus:text-destructive">
          <LogOut className="mr-2 h-4 w-4" />
          Cerrar Sesión
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
