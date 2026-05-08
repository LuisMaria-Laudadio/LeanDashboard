"use client"

import { CalendarDays, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

export function DashboardHeader() {
  return (
    <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Dashboard de Clientes</h1>
        <p className="text-muted-foreground mt-1">
          Análisis de comportamiento y demografía de visitantes
        </p>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted px-3 py-2 rounded-lg">
          <CalendarDays className="h-4 w-4" />
          <span>Hoy, {new Date().toLocaleDateString("es-ES", { 
            day: "numeric", 
            month: "long", 
            year: "numeric" 
          })}</span>
        </div>
        <Button variant="outline" size="icon">
          <RefreshCw className="h-4 w-4" />
          <span className="sr-only">Actualizar datos</span>
        </Button>
        <ThemeToggle />
      </div>
    </header>
  )
}
