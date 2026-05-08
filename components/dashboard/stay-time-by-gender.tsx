"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
} from "recharts"

const stayTimeData = [
  {
    category: "Tiempo Promedio",
    hombres: 22,
    mujeres: 28,
  },
  {
    category: "Tiempo en Compra",
    hombres: 8,
    mujeres: 15,
  },
  {
    category: "Tiempo Navegación",
    hombres: 14,
    mujeres: 13,
  },
]

const conversionData = [
  { name: "Hombres", value: 38, color: "#3b82f6" },
  { name: "Mujeres", value: 48, color: "#ec4899" },
]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
        <p className="font-medium text-foreground mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: {entry.value} min
          </p>
        ))}
      </div>
    )
  }
  return null
}

const ConversionTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
        <p className="font-medium text-foreground">{payload[0].payload.name}</p>
        <p className="text-sm text-muted-foreground">
          Tasa de conversión: <span className="font-semibold text-foreground">{payload[0].value}%</span>
        </p>
      </div>
    )
  }
  return null
}

export function StayTimeByGender() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Tiempo de estadía por género */}
      <Card>
        <CardHeader>
          <CardTitle>Tiempo de Estadía por Género</CardTitle>
          <CardDescription>
            Comparación del tiempo promedio en minutos
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={stayTimeData}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={true} vertical={false} />
                <XAxis type="number" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} unit=" min" />
                <YAxis 
                  dataKey="category" 
                  type="category" 
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} 
                  width={120}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="hombres" name="Hombres" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                <Bar dataKey="mujeres" name="Mujeres" fill="#ec4899" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          {/* Stats summary */}
          <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-border">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <span className="text-sm text-muted-foreground">Hombres</span>
              </div>
              <p className="text-2xl font-bold">22 min</p>
              <p className="text-xs text-muted-foreground">promedio</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <div className="w-3 h-3 rounded-full bg-pink-500" />
                <span className="text-sm text-muted-foreground">Mujeres</span>
              </div>
              <p className="text-2xl font-bold">28 min</p>
              <p className="text-xs text-muted-foreground">promedio</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tasa de conversión por género */}
      <Card>
        <CardHeader>
          <CardTitle>Tasa de Conversión por Género</CardTitle>
          <CardDescription>
            Porcentaje de clientes que realizaron una compra
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={conversionData}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} 
                />
                <YAxis 
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                  unit="%"
                  domain={[0, 100]}
                />
                <Tooltip content={<ConversionTooltip />} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={80}>
                  {conversionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Conversion stats */}
          <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-border">
            <div className="bg-blue-500/10 rounded-lg p-4">
              <p className="text-sm text-muted-foreground mb-1">Hombres</p>
              <p className="text-3xl font-bold text-blue-500">38%</p>
              <p className="text-xs text-muted-foreground mt-1">159 de 418 compraron</p>
            </div>
            <div className="bg-pink-500/10 rounded-lg p-4">
              <p className="text-sm text-muted-foreground mb-1">Mujeres</p>
              <p className="text-3xl font-bold text-pink-500">48%</p>
              <p className="text-xs text-muted-foreground mt-1">145 de 302 compraron</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
