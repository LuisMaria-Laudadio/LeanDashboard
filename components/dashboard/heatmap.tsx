"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type ViewMode = "todos" | "hombres" | "mujeres"
type DayOfWeek = "todos" | "lunes" | "martes" | "miercoles" | "jueves" | "viernes" | "sabado" | "domingo"

const daysOfWeek = [
  { value: "todos", label: "Toda la semana" },
  { value: "lunes", label: "Lunes" },
  { value: "martes", label: "Martes" },
  { value: "miercoles", label: "Miércoles" },
  { value: "jueves", label: "Jueves" },
  { value: "viernes", label: "Viernes" },
  { value: "sabado", label: "Sábado" },
  { value: "domingo", label: "Domingo" },
]

interface DayData {
  intensity: number
  visitors: number
  avgTime: number
}

interface GenderDayData {
  todos: DayData
  lunes: DayData
  martes: DayData
  miercoles: DayData
  jueves: DayData
  viernes: DayData
  sabado: DayData
  domingo: DayData
}

interface ZoneData {
  id: number
  name: string
  x: number
  y: number
  width: number
  height: number
  todos: GenderDayData
  hombres: GenderDayData
  mujeres: GenderDayData
}

const zones: ZoneData[] = [
  { 
    id: 1, 
    name: "Entrada", 
    x: 10, y: 80, width: 15, height: 15,
    todos: {
      todos: { intensity: 0.9, visitors: 680, avgTime: 2 },
      lunes: { intensity: 0.75, visitors: 85, avgTime: 2 },
      martes: { intensity: 0.78, visitors: 88, avgTime: 2 },
      miercoles: { intensity: 0.82, visitors: 92, avgTime: 2 },
      jueves: { intensity: 0.88, visitors: 98, avgTime: 2 },
      viernes: { intensity: 0.95, visitors: 110, avgTime: 2 },
      sabado: { intensity: 1, visitors: 125, avgTime: 3 },
      domingo: { intensity: 0.72, visitors: 82, avgTime: 2 },
    },
    hombres: {
      todos: { intensity: 0.88, visitors: 395, avgTime: 1.5 },
      lunes: { intensity: 0.80, visitors: 52, avgTime: 1 },
      martes: { intensity: 0.82, visitors: 54, avgTime: 1.5 },
      miercoles: { intensity: 0.85, visitors: 56, avgTime: 1.5 },
      jueves: { intensity: 0.88, visitors: 58, avgTime: 1.5 },
      viernes: { intensity: 0.92, visitors: 62, avgTime: 2 },
      sabado: { intensity: 0.95, visitors: 68, avgTime: 2 },
      domingo: { intensity: 0.70, visitors: 45, avgTime: 1 },
    },
    mujeres: {
      todos: { intensity: 0.92, visitors: 285, avgTime: 2.5 },
      lunes: { intensity: 0.70, visitors: 33, avgTime: 2 },
      martes: { intensity: 0.75, visitors: 34, avgTime: 2.5 },
      miercoles: { intensity: 0.80, visitors: 36, avgTime: 2.5 },
      jueves: { intensity: 0.88, visitors: 40, avgTime: 2.5 },
      viernes: { intensity: 0.98, visitors: 48, avgTime: 3 },
      sabado: { intensity: 1, visitors: 57, avgTime: 3 },
      domingo: { intensity: 0.75, visitors: 37, avgTime: 2 },
    }
  },
  { 
    id: 2, 
    name: "Caja", 
    x: 75, y: 80, width: 20, height: 15,
    todos: {
      todos: { intensity: 0.85, visitors: 650, avgTime: 8 },
      lunes: { intensity: 0.70, visitors: 78, avgTime: 6 },
      martes: { intensity: 0.72, visitors: 80, avgTime: 7 },
      miercoles: { intensity: 0.78, visitors: 85, avgTime: 7 },
      jueves: { intensity: 0.85, visitors: 95, avgTime: 8 },
      viernes: { intensity: 0.95, visitors: 108, avgTime: 9 },
      sabado: { intensity: 1, visitors: 120, avgTime: 10 },
      domingo: { intensity: 0.72, visitors: 84, avgTime: 7 },
    },
    hombres: {
      todos: { intensity: 0.80, visitors: 340, avgTime: 6 },
      lunes: { intensity: 0.72, visitors: 42, avgTime: 5 },
      martes: { intensity: 0.75, visitors: 44, avgTime: 5 },
      miercoles: { intensity: 0.78, visitors: 46, avgTime: 6 },
      jueves: { intensity: 0.82, visitors: 50, avgTime: 6 },
      viernes: { intensity: 0.88, visitors: 55, avgTime: 7 },
      sabado: { intensity: 0.92, visitors: 60, avgTime: 7 },
      domingo: { intensity: 0.68, visitors: 43, avgTime: 5 },
    },
    mujeres: {
      todos: { intensity: 0.90, visitors: 310, avgTime: 10 },
      lunes: { intensity: 0.68, visitors: 36, avgTime: 8 },
      martes: { intensity: 0.70, visitors: 36, avgTime: 9 },
      miercoles: { intensity: 0.78, visitors: 39, avgTime: 9 },
      jueves: { intensity: 0.88, visitors: 45, avgTime: 10 },
      viernes: { intensity: 1, visitors: 53, avgTime: 12 },
      sabado: { intensity: 1, visitors: 60, avgTime: 13 },
      domingo: { intensity: 0.78, visitors: 41, avgTime: 9 },
    }
  },
  { 
    id: 3, 
    name: "Electrónicos", 
    x: 10, y: 45, width: 25, height: 30,
    todos: {
      todos: { intensity: 0.7, visitors: 420, avgTime: 12 },
      lunes: { intensity: 0.65, visitors: 55, avgTime: 10 },
      martes: { intensity: 0.68, visitors: 58, avgTime: 11 },
      miercoles: { intensity: 0.70, visitors: 60, avgTime: 12 },
      jueves: { intensity: 0.72, visitors: 62, avgTime: 12 },
      viernes: { intensity: 0.75, visitors: 65, avgTime: 13 },
      sabado: { intensity: 0.78, visitors: 70, avgTime: 14 },
      domingo: { intensity: 0.58, visitors: 50, avgTime: 10 },
    },
    hombres: {
      todos: { intensity: 0.95, visitors: 320, avgTime: 18 },
      lunes: { intensity: 0.90, visitors: 42, avgTime: 16 },
      martes: { intensity: 0.92, visitors: 44, avgTime: 17 },
      miercoles: { intensity: 0.94, visitors: 46, avgTime: 18 },
      jueves: { intensity: 0.96, visitors: 48, avgTime: 18 },
      viernes: { intensity: 1, visitors: 52, avgTime: 20 },
      sabado: { intensity: 1, visitors: 55, avgTime: 22 },
      domingo: { intensity: 0.78, visitors: 33, avgTime: 14 },
    },
    mujeres: {
      todos: { intensity: 0.35, visitors: 100, avgTime: 5 },
      lunes: { intensity: 0.30, visitors: 13, avgTime: 4 },
      martes: { intensity: 0.32, visitors: 14, avgTime: 4 },
      miercoles: { intensity: 0.35, visitors: 14, avgTime: 5 },
      jueves: { intensity: 0.38, visitors: 14, avgTime: 5 },
      viernes: { intensity: 0.40, visitors: 13, avgTime: 5 },
      sabado: { intensity: 0.42, visitors: 15, avgTime: 6 },
      domingo: { intensity: 0.35, visitors: 17, avgTime: 5 },
    }
  },
  { 
    id: 4, 
    name: "Ropa", 
    x: 40, y: 45, width: 25, height: 30,
    todos: {
      todos: { intensity: 0.95, visitors: 710, avgTime: 15 },
      lunes: { intensity: 0.80, visitors: 85, avgTime: 12 },
      martes: { intensity: 0.82, visitors: 88, avgTime: 13 },
      miercoles: { intensity: 0.88, visitors: 95, avgTime: 14 },
      jueves: { intensity: 0.92, visitors: 102, avgTime: 15 },
      viernes: { intensity: 1, visitors: 115, avgTime: 17 },
      sabado: { intensity: 1, visitors: 130, avgTime: 18 },
      domingo: { intensity: 0.85, visitors: 95, avgTime: 14 },
    },
    hombres: {
      todos: { intensity: 0.55, visitors: 210, avgTime: 8 },
      lunes: { intensity: 0.48, visitors: 26, avgTime: 6 },
      martes: { intensity: 0.50, visitors: 27, avgTime: 7 },
      miercoles: { intensity: 0.52, visitors: 28, avgTime: 7 },
      jueves: { intensity: 0.55, visitors: 30, avgTime: 8 },
      viernes: { intensity: 0.60, visitors: 34, avgTime: 9 },
      sabado: { intensity: 0.65, visitors: 38, avgTime: 10 },
      domingo: { intensity: 0.50, visitors: 27, avgTime: 7 },
    },
    mujeres: {
      todos: { intensity: 1, visitors: 500, avgTime: 22 },
      lunes: { intensity: 0.90, visitors: 59, avgTime: 18 },
      martes: { intensity: 0.92, visitors: 61, avgTime: 19 },
      miercoles: { intensity: 0.96, visitors: 67, avgTime: 21 },
      jueves: { intensity: 0.98, visitors: 72, avgTime: 22 },
      viernes: { intensity: 1, visitors: 81, avgTime: 25 },
      sabado: { intensity: 1, visitors: 92, avgTime: 28 },
      domingo: { intensity: 0.92, visitors: 68, avgTime: 20 },
    }
  },
  { 
    id: 5, 
    name: "Hogar", 
    x: 70, y: 45, width: 25, height: 30,
    todos: {
      todos: { intensity: 0.5, visitors: 280, avgTime: 10 },
      lunes: { intensity: 0.42, visitors: 35, avgTime: 8 },
      martes: { intensity: 0.45, visitors: 37, avgTime: 9 },
      miercoles: { intensity: 0.48, visitors: 38, avgTime: 9 },
      jueves: { intensity: 0.52, visitors: 40, avgTime: 10 },
      viernes: { intensity: 0.55, visitors: 43, avgTime: 11 },
      sabado: { intensity: 0.62, visitors: 50, avgTime: 12 },
      domingo: { intensity: 0.48, visitors: 37, avgTime: 9 },
    },
    hombres: {
      todos: { intensity: 0.45, visitors: 130, avgTime: 8 },
      lunes: { intensity: 0.40, visitors: 16, avgTime: 6 },
      martes: { intensity: 0.42, visitors: 17, avgTime: 7 },
      miercoles: { intensity: 0.45, visitors: 18, avgTime: 7 },
      jueves: { intensity: 0.48, visitors: 19, avgTime: 8 },
      viernes: { intensity: 0.50, visitors: 20, avgTime: 9 },
      sabado: { intensity: 0.55, visitors: 22, avgTime: 10 },
      domingo: { intensity: 0.42, visitors: 18, avgTime: 7 },
    },
    mujeres: {
      todos: { intensity: 0.55, visitors: 150, avgTime: 12 },
      lunes: { intensity: 0.45, visitors: 19, avgTime: 10 },
      martes: { intensity: 0.48, visitors: 20, avgTime: 11 },
      miercoles: { intensity: 0.52, visitors: 20, avgTime: 11 },
      jueves: { intensity: 0.58, visitors: 21, avgTime: 12 },
      viernes: { intensity: 0.62, visitors: 23, avgTime: 13 },
      sabado: { intensity: 0.70, visitors: 28, avgTime: 14 },
      domingo: { intensity: 0.55, visitors: 19, avgTime: 11 },
    }
  },
  { 
    id: 6, 
    name: "Alimentos", 
    x: 10, y: 10, width: 35, height: 30,
    todos: {
      todos: { intensity: 0.8, visitors: 520, avgTime: 14 },
      lunes: { intensity: 0.72, visitors: 68, avgTime: 12 },
      martes: { intensity: 0.75, visitors: 70, avgTime: 13 },
      miercoles: { intensity: 0.78, visitors: 72, avgTime: 13 },
      jueves: { intensity: 0.82, visitors: 75, avgTime: 14 },
      viernes: { intensity: 0.88, visitors: 80, avgTime: 15 },
      sabado: { intensity: 0.92, visitors: 88, avgTime: 16 },
      domingo: { intensity: 0.75, visitors: 67, avgTime: 13 },
    },
    hombres: {
      todos: { intensity: 0.75, visitors: 250, avgTime: 12 },
      lunes: { intensity: 0.70, visitors: 33, avgTime: 10 },
      martes: { intensity: 0.72, visitors: 34, avgTime: 11 },
      miercoles: { intensity: 0.75, visitors: 35, avgTime: 11 },
      jueves: { intensity: 0.78, visitors: 36, avgTime: 12 },
      viernes: { intensity: 0.82, visitors: 38, avgTime: 13 },
      sabado: { intensity: 0.88, visitors: 42, avgTime: 14 },
      domingo: { intensity: 0.72, visitors: 32, avgTime: 11 },
    },
    mujeres: {
      todos: { intensity: 0.85, visitors: 270, avgTime: 16 },
      lunes: { intensity: 0.75, visitors: 35, avgTime: 14 },
      martes: { intensity: 0.78, visitors: 36, avgTime: 15 },
      miercoles: { intensity: 0.82, visitors: 37, avgTime: 15 },
      jueves: { intensity: 0.88, visitors: 39, avgTime: 16 },
      viernes: { intensity: 0.92, visitors: 42, avgTime: 17 },
      sabado: { intensity: 0.98, visitors: 46, avgTime: 18 },
      domingo: { intensity: 0.80, visitors: 35, avgTime: 15 },
    }
  },
  { 
    id: 7, 
    name: "Promociones", 
    x: 50, y: 10, width: 20, height: 30,
    todos: {
      todos: { intensity: 1, visitors: 750, avgTime: 8 },
      lunes: { intensity: 0.85, visitors: 95, avgTime: 6 },
      martes: { intensity: 0.88, visitors: 98, avgTime: 7 },
      miercoles: { intensity: 0.92, visitors: 102, avgTime: 7 },
      jueves: { intensity: 0.95, visitors: 108, avgTime: 8 },
      viernes: { intensity: 1, visitors: 118, avgTime: 9 },
      sabado: { intensity: 1, visitors: 135, avgTime: 10 },
      domingo: { intensity: 0.88, visitors: 94, avgTime: 7 },
    },
    hombres: {
      todos: { intensity: 0.90, visitors: 380, avgTime: 6 },
      lunes: { intensity: 0.82, visitors: 48, avgTime: 5 },
      martes: { intensity: 0.85, visitors: 50, avgTime: 5 },
      miercoles: { intensity: 0.88, visitors: 52, avgTime: 6 },
      jueves: { intensity: 0.90, visitors: 55, avgTime: 6 },
      viernes: { intensity: 0.95, visitors: 60, avgTime: 7 },
      sabado: { intensity: 1, visitors: 68, avgTime: 8 },
      domingo: { intensity: 0.82, visitors: 47, avgTime: 5 },
    },
    mujeres: {
      todos: { intensity: 0.98, visitors: 370, avgTime: 10 },
      lunes: { intensity: 0.88, visitors: 47, avgTime: 8 },
      martes: { intensity: 0.90, visitors: 48, avgTime: 9 },
      miercoles: { intensity: 0.95, visitors: 50, avgTime: 9 },
      jueves: { intensity: 0.98, visitors: 53, avgTime: 10 },
      viernes: { intensity: 1, visitors: 58, avgTime: 11 },
      sabado: { intensity: 1, visitors: 67, avgTime: 12 },
      domingo: { intensity: 0.92, visitors: 47, avgTime: 9 },
    }
  },
  { 
    id: 8, 
    name: "Probadores", 
    x: 75, y: 10, width: 20, height: 30,
    todos: {
      todos: { intensity: 0.6, visitors: 340, avgTime: 12 },
      lunes: { intensity: 0.50, visitors: 42, avgTime: 10 },
      martes: { intensity: 0.52, visitors: 44, avgTime: 11 },
      miercoles: { intensity: 0.58, visitors: 48, avgTime: 11 },
      jueves: { intensity: 0.62, visitors: 50, avgTime: 12 },
      viernes: { intensity: 0.68, visitors: 55, avgTime: 13 },
      sabado: { intensity: 0.75, visitors: 62, avgTime: 14 },
      domingo: { intensity: 0.55, visitors: 39, avgTime: 10 },
    },
    hombres: {
      todos: { intensity: 0.30, visitors: 80, avgTime: 6 },
      lunes: { intensity: 0.25, visitors: 10, avgTime: 5 },
      martes: { intensity: 0.28, visitors: 11, avgTime: 5 },
      miercoles: { intensity: 0.30, visitors: 11, avgTime: 6 },
      jueves: { intensity: 0.32, visitors: 12, avgTime: 6 },
      viernes: { intensity: 0.35, visitors: 13, avgTime: 7 },
      sabado: { intensity: 0.40, visitors: 14, avgTime: 8 },
      domingo: { intensity: 0.28, visitors: 9, avgTime: 5 },
    },
    mujeres: {
      todos: { intensity: 0.85, visitors: 260, avgTime: 15 },
      lunes: { intensity: 0.75, visitors: 32, avgTime: 13 },
      martes: { intensity: 0.78, visitors: 33, avgTime: 14 },
      miercoles: { intensity: 0.82, visitors: 37, avgTime: 14 },
      jueves: { intensity: 0.88, visitors: 38, avgTime: 15 },
      viernes: { intensity: 0.92, visitors: 42, avgTime: 16 },
      sabado: { intensity: 1, visitors: 48, avgTime: 18 },
      domingo: { intensity: 0.78, visitors: 30, avgTime: 13 },
    }
  },
]

function getHeatColor(intensity: number, mode: ViewMode): string {
  if (mode === "hombres") {
    if (intensity >= 0.9) return "bg-blue-600"
    if (intensity >= 0.7) return "bg-blue-500"
    if (intensity >= 0.5) return "bg-blue-400"
    if (intensity >= 0.3) return "bg-blue-300"
    return "bg-blue-200"
  }
  if (mode === "mujeres") {
    if (intensity >= 0.9) return "bg-pink-600"
    if (intensity >= 0.7) return "bg-pink-500"
    if (intensity >= 0.5) return "bg-pink-400"
    if (intensity >= 0.3) return "bg-pink-300"
    return "bg-pink-200"
  }
  // Todos
  if (intensity >= 0.9) return "bg-red-500"
  if (intensity >= 0.7) return "bg-orange-500"
  if (intensity >= 0.5) return "bg-yellow-500"
  if (intensity >= 0.3) return "bg-green-400"
  return "bg-green-200"
}

function getLegendColors(mode: ViewMode) {
  if (mode === "hombres") {
    return [
      { color: "bg-blue-600", label: "Muy Alta (90-100%)" },
      { color: "bg-blue-500", label: "Alta (70-89%)" },
      { color: "bg-blue-400", label: "Media (50-69%)" },
      { color: "bg-blue-300", label: "Baja (30-49%)" },
      { color: "bg-blue-200", label: "Muy Baja (<30%)" },
    ]
  }
  if (mode === "mujeres") {
    return [
      { color: "bg-pink-600", label: "Muy Alta (90-100%)" },
      { color: "bg-pink-500", label: "Alta (70-89%)" },
      { color: "bg-pink-400", label: "Media (50-69%)" },
      { color: "bg-pink-300", label: "Baja (30-49%)" },
      { color: "bg-pink-200", label: "Muy Baja (<30%)" },
    ]
  }
  return [
    { color: "bg-red-500", label: "Muy Alta (90-100%)" },
    { color: "bg-orange-500", label: "Alta (70-89%)" },
    { color: "bg-yellow-500", label: "Media (50-69%)" },
    { color: "bg-green-400", label: "Baja (30-49%)" },
    { color: "bg-green-200", label: "Muy Baja (<30%)" },
  ]
}

export function Heatmap() {
  const [viewMode, setViewMode] = useState<ViewMode>("todos")
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>("todos")

  const getZoneData = (zone: ZoneData): DayData => {
    return zone[viewMode][selectedDay]
  }

  const sortedZones = [...zones].sort((a, b) => getZoneData(b).visitors - getZoneData(a).visitors)

  const legendColors = getLegendColors(viewMode)

  const totalVisitors = zones.reduce((sum, zone) => sum + getZoneData(zone).visitors, 0)
  const avgTimeAll = Math.round(zones.reduce((sum, zone) => sum + getZoneData(zone).avgTime, 0) / zones.length)

  const selectedDayLabel = daysOfWeek.find(d => d.value === selectedDay)?.label || "Toda la semana"

  return (
    <Card className="col-span-full">
      <CardHeader>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <CardTitle>Mapa de Calor del Local</CardTitle>
              <CardDescription>Zonas donde los clientes pasan más tiempo - filtrado por género y día</CardDescription>
            </div>
            <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as ViewMode)}>
              <TabsList>
                <TabsTrigger value="todos">Todos</TabsTrigger>
                <TabsTrigger value="hombres">Hombres</TabsTrigger>
                <TabsTrigger value="mujeres">Mujeres</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">Día de la semana:</span>
            <Select value={selectedDay} onValueChange={(v) => setSelectedDay(v as DayOfWeek)}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Seleccionar día" />
              </SelectTrigger>
              <SelectContent>
                {daysOfWeek.map((day) => (
                  <SelectItem key={day.value} value={day.value}>
                    {day.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Map */}
          <div className="relative w-full lg:w-2/3 aspect-[4/3] bg-muted rounded-lg border-2 border-border overflow-hidden">
            {/* Grid lines */}
            <div className="absolute inset-0 grid grid-cols-10 grid-rows-10">
              {Array.from({ length: 100 }).map((_, i) => (
                <div key={i} className="border border-border/20" />
              ))}
            </div>
            
            {/* Zones */}
            {zones.map((zone) => {
              const data = getZoneData(zone)
              return (
                <div
                  key={zone.id}
                  className={`absolute ${getHeatColor(data.intensity, viewMode)} rounded-lg flex items-center justify-center transition-all hover:scale-105 hover:z-10 cursor-pointer group`}
                  style={{
                    left: `${zone.x}%`,
                    top: `${zone.y}%`,
                    width: `${zone.width}%`,
                    height: `${zone.height}%`,
                    opacity: 0.7 + data.intensity * 0.3,
                  }}
                >
                  <div className="text-center text-white drop-shadow-md">
                    <p className="font-semibold text-xs sm:text-sm">{zone.name}</p>
                    <p className="text-[10px] sm:text-xs opacity-90">{data.visitors}</p>
                  </div>
                  
                  {/* Tooltip on hover */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-popover text-popover-foreground text-xs rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-20 border">
                    <p className="font-semibold">{zone.name}</p>
                    <p className="text-muted-foreground text-[10px] mb-1">{selectedDayLabel}</p>
                    <p>{data.visitors} visitantes</p>
                    <p>Tiempo promedio: {data.avgTime} min</p>
                    <p>Intensidad: {Math.round(data.intensity * 100)}%</p>
                    {viewMode === "todos" && (
                      <div className="border-t mt-1 pt-1">
                        <p className="text-blue-400">Hombres: {zone.hombres[selectedDay].visitors} ({zone.hombres[selectedDay].avgTime} min)</p>
                        <p className="text-pink-400">Mujeres: {zone.mujeres[selectedDay].visitors} ({zone.mujeres[selectedDay].avgTime} min)</p>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
            
            {/* Labels */}
            <div className="absolute top-2 left-2 bg-background/80 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium">
              Planta del Local
            </div>
            <div className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium flex flex-col items-end gap-0.5">
              <span>{viewMode === "todos" ? "Vista General" : viewMode === "hombres" ? "Solo Hombres" : "Solo Mujeres"}</span>
              <span className="text-muted-foreground">{selectedDayLabel}</span>
            </div>
          </div>
          
          {/* Legend and Stats */}
          <div className="lg:w-1/3 space-y-4">
            {/* Summary Stats */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-muted rounded-lg p-3 text-center">
                <p className="text-2xl font-bold">{totalVisitors}</p>
                <p className="text-xs text-muted-foreground">Visitantes</p>
              </div>
              <div className="bg-muted rounded-lg p-3 text-center">
                <p className="text-2xl font-bold">{avgTimeAll} min</p>
                <p className="text-xs text-muted-foreground">Tiempo Prom.</p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Leyenda de Intensidad</h4>
              <div className="space-y-2">
                {legendColors.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded ${item.color}`} />
                    <span className="text-sm">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="border-t pt-4">
              <h4 className="font-semibold mb-3">
                Top Zonas - {selectedDayLabel}
                {viewMode !== "todos" && ` (${viewMode === "hombres" ? "Hombres" : "Mujeres"})`}
              </h4>
              <div className="space-y-2">
                {sortedZones
                  .slice(0, 5)
                  .map((zone, index) => {
                    const data = getZoneData(zone)
                    return (
                      <div key={zone.id} className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2">
                          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-medium text-white ${
                            viewMode === "hombres" ? "bg-blue-500" : viewMode === "mujeres" ? "bg-pink-500" : "bg-primary"
                          }`}>
                            {index + 1}
                          </span>
                          {zone.name}
                        </span>
                        <div className="text-right">
                          <span className="font-medium">{data.visitors}</span>
                          <span className="text-muted-foreground text-xs ml-1">({data.avgTime}m)</span>
                        </div>
                      </div>
                    )
                  })}
              </div>
            </div>

            {/* Gender Comparison */}
            {viewMode === "todos" && (
              <div className="border-t pt-4">
                <h4 className="font-semibold mb-3">Zonas Preferidas - {selectedDayLabel}</h4>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-blue-500 font-medium mb-1">Hombres prefieren:</p>
                    <div className="flex flex-wrap gap-1">
                      {[...zones]
                        .sort((a, b) => b.hombres[selectedDay].intensity - a.hombres[selectedDay].intensity)
                        .slice(0, 3)
                        .map((zone) => (
                          <span key={zone.id} className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">
                            {zone.name}
                          </span>
                        ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-pink-500 font-medium mb-1">Mujeres prefieren:</p>
                    <div className="flex flex-wrap gap-1">
                      {[...zones]
                        .sort((a, b) => b.mujeres[selectedDay].intensity - a.mujeres[selectedDay].intensity)
                        .slice(0, 3)
                        .map((zone) => (
                          <span key={zone.id} className="text-xs bg-pink-100 text-pink-700 px-2 py-0.5 rounded">
                            {zone.name}
                          </span>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Day comparison hint */}
            {selectedDay !== "todos" && (
              <div className="border-t pt-4">
                <div className="bg-muted/50 rounded-lg p-3">
                  <p className="text-xs text-muted-foreground">
                    Mostrando datos de <span className="font-medium text-foreground">{selectedDayLabel}</span>. 
                    Selecciona &quot;Toda la semana&quot; para ver el total acumulado.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
