"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Clock, TrendingUp, MapPin, ShoppingCart } from "lucide-react"

const stats = [
  {
    title: "Total Clientes Hoy",
    value: "720",
    change: "+12.5%",
    changeType: "positive" as const,
    icon: Users,
  },
  {
    title: "Tiempo Promedio",
    value: "24 min",
    change: "+3 min",
    changeType: "positive" as const,
    icon: Clock,
  },
  {
    title: "Tasa de Conversión",
    value: "42%",
    change: "+8.3%",
    changeType: "positive" as const,
    icon: ShoppingCart,
  },
  {
    title: "Tasa de Retorno",
    value: "34%",
    change: "+5.2%",
    changeType: "positive" as const,
    icon: TrendingUp,
  },
  {
    title: "Zonas Activas",
    value: "8/12",
    change: "67%",
    changeType: "neutral" as const,
    icon: MapPin,
  },
]

export function StatsCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className={`text-xs ${
              stat.changeType === "positive" 
                ? "text-emerald-600" 
                : stat.changeType === "negative" 
                ? "text-red-600" 
                : "text-muted-foreground"
            }`}>
              {stat.change} vs. ayer
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
