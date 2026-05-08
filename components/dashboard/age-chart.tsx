"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const data = [
  { group: "18-24", cantidad: 145, color: "#06b6d4" },
  { group: "25-30", cantidad: 234, color: "#3b82f6" },
  { group: "31-40", cantidad: 189, color: "#8b5cf6" },
  { group: "41-50", cantidad: 98, color: "#f59e0b" },
  { group: "51+", cantidad: 54, color: "#ef4444" },
]

export function AgeChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Distribución por Edad</CardTitle>
        <CardDescription>Grupos etarios de los clientes</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ left: 10, right: 30 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
              <XAxis type="number" />
              <YAxis dataKey="group" type="category" width={50} />
              <Tooltip 
                formatter={(value: number) => [`${value} clientes`, "Cantidad"]}
                contentStyle={{ 
                  backgroundColor: "hsl(var(--card))", 
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px"
                }}
              />
              <Bar dataKey="cantidad" radius={[0, 4, 4, 0]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
