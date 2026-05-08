"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

const weeklyDataByGender = [
  { day: "Lunes", hombres: 85, mujeres: 62 },
  { day: "Martes", hombres: 72, mujeres: 58 },
  { day: "Miércoles", hombres: 68, mujeres: 71 },
  { day: "Jueves", hombres: 78, mujeres: 65 },
  { day: "Viernes", hombres: 120, mujeres: 98 },
  { day: "Sábado", hombres: 145, mujeres: 132 },
  { day: "Domingo", hombres: 92, mujeres: 85 },
]

const weeklyAgeDataMen = [
  { day: "Lun", "18-24": 25, "25-30": 32, "31-40": 18, "41-50": 7, "51+": 3 },
  { day: "Mar", "18-24": 22, "25-30": 28, "31-40": 15, "41-50": 5, "51+": 2 },
  { day: "Mié", "18-24": 20, "25-30": 25, "31-40": 14, "41-50": 6, "51+": 3 },
  { day: "Jue", "18-24": 24, "25-30": 30, "31-40": 16, "41-50": 5, "51+": 3 },
  { day: "Vie", "18-24": 38, "25-30": 45, "31-40": 25, "41-50": 8, "51+": 4 },
  { day: "Sáb", "18-24": 48, "25-30": 52, "31-40": 28, "41-50": 12, "51+": 5 },
  { day: "Dom", "18-24": 28, "25-30": 35, "31-40": 18, "41-50": 8, "51+": 3 },
]

const weeklyAgeDataWomen = [
  { day: "Lun", "18-24": 20, "25-30": 22, "31-40": 12, "41-50": 5, "51+": 3 },
  { day: "Mar", "18-24": 18, "25-30": 20, "31-40": 12, "41-50": 5, "51+": 3 },
  { day: "Mié", "18-24": 24, "25-30": 25, "31-40": 14, "41-50": 5, "51+": 3 },
  { day: "Jue", "18-24": 20, "25-30": 24, "31-40": 13, "41-50": 5, "51+": 3 },
  { day: "Vie", "18-24": 32, "25-30": 35, "31-40": 20, "41-50": 7, "51+": 4 },
  { day: "Sáb", "18-24": 45, "25-30": 48, "31-40": 25, "41-50": 9, "51+": 5 },
  { day: "Dom", "18-24": 28, "25-30": 30, "31-40": 17, "41-50": 7, "51+": 3 },
]

const ageColors = {
  "18-24": "#3b82f6",
  "25-30": "#10b981",
  "31-40": "#f59e0b",
  "41-50": "#ef4444",
  "51+": "#8b5cf6",
}

interface CustomTooltipProps {
  active?: boolean
  payload?: Array<{
    name: string
    value: number
    color: string
  }>
  label?: string
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg shadow-lg p-3">
        <p className="font-semibold text-foreground mb-2">{label}</p>
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-muted-foreground">{entry.name}:</span>
            <span className="font-medium text-foreground">{entry.value}</span>
          </div>
        ))}
      </div>
    )
  }
  return null
}

export function WeeklyGenderAgeChart() {
  const [selectedGender, setSelectedGender] = useState<"hombres" | "mujeres">("hombres")

  const currentAgeData = selectedGender === "hombres" ? weeklyAgeDataMen : weeklyAgeDataWomen

  return (
    <Card>
      <CardHeader>
        <CardTitle>Visitas Semanales por Género y Edad</CardTitle>
        <CardDescription>
          Distribución de visitas por día de la semana, género y rango de edad
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Vista General</TabsTrigger>
            <TabsTrigger value="men">Hombres</TabsTrigger>
            <TabsTrigger value="women">Mujeres</TabsTrigger>
          </TabsList>

          {/* Vista General - Comparación Hombres vs Mujeres por día */}
          <TabsContent value="overview" className="space-y-4">
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyDataByGender} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis
                    dataKey="day"
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                  />
                  <YAxis
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    wrapperStyle={{ paddingTop: "20px" }}
                    formatter={(value) => (
                      <span className="text-foreground capitalize">{value}</span>
                    )}
                  />
                  <Bar
                    dataKey="hombres"
                    name="Hombres"
                    fill="#3b82f6"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="mujeres"
                    name="Mujeres"
                    fill="#ec4899"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Resumen semanal */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
              <div className="text-center p-4 rounded-lg bg-blue-500/10">
                <p className="text-sm text-muted-foreground">Total Hombres</p>
                <p className="text-2xl font-bold text-blue-500">660</p>
                <p className="text-xs text-muted-foreground">Pico: Sábado (145)</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-pink-500/10">
                <p className="text-sm text-muted-foreground">Total Mujeres</p>
                <p className="text-2xl font-bold text-pink-500">571</p>
                <p className="text-xs text-muted-foreground">Pico: Sábado (132)</p>
              </div>
            </div>
          </TabsContent>

          {/* Vista Hombres - Desglose por edad */}
          <TabsContent value="men" className="space-y-4">
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyAgeDataMen} barSize={12}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis
                    dataKey="day"
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                  />
                  <YAxis
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    wrapperStyle={{ paddingTop: "20px" }}
                    formatter={(value) => (
                      <span className="text-foreground">{value} años</span>
                    )}
                  />
                  {Object.entries(ageColors).map(([age, color]) => (
                    <Bar
                      key={age}
                      dataKey={age}
                      name={age}
                      fill={color}
                      stackId="a"
                      radius={age === "51+" ? [4, 4, 0, 0] : [0, 0, 0, 0]}
                    />
                  ))}
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Desglose por edad - Hombres */}
            <div className="grid grid-cols-5 gap-2 pt-4 border-t border-border">
              {Object.entries(ageColors).map(([age, color]) => {
                const total = weeklyAgeDataMen.reduce((sum, day) => sum + (day[age as keyof typeof day] as number || 0), 0)
                return (
                  <div key={age} className="text-center p-3 rounded-lg" style={{ backgroundColor: `${color}15` }}>
                    <p className="text-xs text-muted-foreground">{age} años</p>
                    <p className="text-lg font-bold" style={{ color }}>{total}</p>
                  </div>
                )
              })}
            </div>
          </TabsContent>

          {/* Vista Mujeres - Desglose por edad */}
          <TabsContent value="women" className="space-y-4">
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyAgeDataWomen} barSize={12}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis
                    dataKey="day"
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                  />
                  <YAxis
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    wrapperStyle={{ paddingTop: "20px" }}
                    formatter={(value) => (
                      <span className="text-foreground">{value} años</span>
                    )}
                  />
                  {Object.entries(ageColors).map(([age, color]) => (
                    <Bar
                      key={age}
                      dataKey={age}
                      name={age}
                      fill={color}
                      stackId="a"
                      radius={age === "51+" ? [4, 4, 0, 0] : [0, 0, 0, 0]}
                    />
                  ))}
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Desglose por edad - Mujeres */}
            <div className="grid grid-cols-5 gap-2 pt-4 border-t border-border">
              {Object.entries(ageColors).map(([age, color]) => {
                const total = weeklyAgeDataWomen.reduce((sum, day) => sum + (day[age as keyof typeof day] as number || 0), 0)
                return (
                  <div key={age} className="text-center p-3 rounded-lg" style={{ backgroundColor: `${color}15` }}>
                    <p className="text-xs text-muted-foreground">{age} años</p>
                    <p className="text-lg font-bold" style={{ color }}>{total}</p>
                  </div>
                )
              })}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
