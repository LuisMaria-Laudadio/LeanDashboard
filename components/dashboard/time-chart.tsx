"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const data = [
  { hora: "8:00", ingresos: 45 },
  { hora: "9:00", ingresos: 82 },
  { hora: "10:00", ingresos: 120 },
  { hora: "11:00", ingresos: 95 },
  { hora: "12:00", ingresos: 150 },
  { hora: "13:00", ingresos: 180 },
  { hora: "14:00", ingresos: 165 },
  { hora: "15:00", ingresos: 140 },
  { hora: "16:00", ingresos: 130 },
  { hora: "17:00", ingresos: 175 },
  { hora: "18:00", ingresos: 195 },
  { hora: "19:00", ingresos: 160 },
  { hora: "20:00", ingresos: 85 },
]

export function TimeChart() {
  return (
    <Card className="col-span-full lg:col-span-2">
      <CardHeader>
        <CardTitle>Ingresos por Hora</CardTitle>
        <CardDescription>Cantidad de clientes que ingresaron durante el día</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis 
                dataKey="hora" 
                tick={{ fontSize: 12 }}
                tickLine={false}
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip 
                formatter={(value: number) => [`${value} clientes`, "Ingresos"]}
                contentStyle={{ 
                  backgroundColor: "hsl(var(--card))", 
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px"
                }}
              />
              <Bar 
                dataKey="ingresos" 
                fill="#3b82f6" 
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
