"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Lock, 
  Sparkles, 
  CalendarDays, 
  Gift, 
  TrendingUp, 
  Target,
  BarChart3,
  Users,
  Zap,
  ChevronDown,
  Heart,
  Frown,
  Meh,
  Smile,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  Clock,
  Star
} from "lucide-react"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { cn } from "@/lib/utils"

// ==================== SHARED COMPONENTS ====================

interface InsightCardProps {
  title: string
  description: string
  icon: React.ElementType
  previewData?: string
  category: string
}

function LockedInsightCard({ title, description, icon: Icon, previewData, category }: InsightCardProps) {
  return (
    <Card className="relative overflow-hidden group">
      <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] z-10 flex items-center justify-center">
        <div className="flex flex-col items-center gap-2 text-center px-4">
          <div className="p-3 rounded-full bg-muted/80 border border-border/50">
            <Lock className="h-5 w-5 text-muted-foreground" />
          </div>
          <span className="text-xs text-muted-foreground font-medium">Proximamente</span>
        </div>
      </div>
      
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <Badge variant="secondary" className="text-xs font-normal opacity-70">
            {category}
          </Badge>
          <Icon className="h-4 w-4 text-muted-foreground/50" />
        </div>
        <CardTitle className="text-sm font-medium mt-2 opacity-60">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-muted-foreground/60 mb-3">
          {description}
        </p>
        {previewData && (
          <div className="text-2xl font-bold opacity-40">
            {previewData}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function SatisfactionBar({ value, label }: { value: number; label: string }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground/60">{label}</span>
        <span className="font-medium opacity-40">{value}%</span>
      </div>
      <div className="flex items-center gap-2">
        <Frown className="h-4 w-4 text-red-400/50 flex-shrink-0" />
        <div className="flex-1 h-2 bg-muted/30 rounded-full overflow-hidden">
          <div 
            className="h-full rounded-full bg-gradient-to-r from-red-400/40 via-yellow-400/40 to-green-400/40"
            style={{ width: `${value}%` }}
          />
        </div>
        <Smile className="h-4 w-4 text-green-400/50 flex-shrink-0" />
      </div>
    </div>
  )
}

interface CareCardProps {
  title: string
  description: string
  icon: React.ElementType
  category: string
  children?: React.ReactNode
}

function LockedCareCard({ title, description, icon: Icon, category, children }: CareCardProps) {
  return (
    <Card className="relative overflow-hidden group">
      <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] z-10 flex items-center justify-center">
        <div className="flex flex-col items-center gap-2 text-center px-4">
          <div className="p-3 rounded-full bg-muted/80 border border-border/50">
            <Lock className="h-5 w-5 text-muted-foreground" />
          </div>
          <span className="text-xs text-muted-foreground font-medium">Proximamente</span>
        </div>
      </div>
      
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <Badge variant="secondary" className="text-xs font-normal opacity-70">
            {category}
          </Badge>
          <Icon className="h-4 w-4 text-muted-foreground/50" />
        </div>
        <CardTitle className="text-sm font-medium mt-2 opacity-60">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-muted-foreground/60 mb-3">
          {description}
        </p>
        {children}
      </CardContent>
    </Card>
  )
}

// ==================== LEENA INSIGHTS ====================

function LeenaInsightsBlock({ 
  isOpen, 
  onOpenChange 
}: { 
  isOpen: boolean
  onOpenChange: (open: boolean) => void 
}) {
  const insights: InsightCardProps[] = [
    {
      title: "Prediccion Navidad 2025",
      description: "Proyeccion de afluencia basada en datos historicos de temporadas festivas",
      icon: Gift,
      previewData: "+45%",
      category: "Temporada"
    },
    {
      title: "Mejor Horario Promociones",
      description: "Horarios optimos para lanzar ofertas segun comportamiento del cliente",
      icon: CalendarDays,
      previewData: "14:00-17:00",
      category: "Optimizacion"
    },
    {
      title: "Segmentos de Alto Valor",
      description: "Identificacion automatica de grupos de clientes con mayor conversion",
      icon: Target,
      previewData: "3 grupos",
      category: "Segmentacion"
    },
    {
      title: "Tendencias Estacionales",
      description: "Patrones de comportamiento por epoca del ano y eventos especiales",
      icon: TrendingUp,
      previewData: "12 patrones",
      category: "Analisis"
    },
    {
      title: "ROI de Promociones",
      description: "Medicion del impacto de campanas promocionales en tiempo real",
      icon: BarChart3,
      previewData: "2.4x",
      category: "Metricas"
    },
    {
      title: "Clientes Recurrentes",
      description: "Analisis de fidelizacion y prediccion de retorno de clientes",
      icon: Users,
      previewData: "68%",
      category: "Fidelizacion"
    },
  ]

  return (
    <Collapsible open={isOpen} onOpenChange={onOpenChange}>
      <Card className="border-primary/20 bg-gradient-to-b from-primary/5 to-transparent h-full">
        <CollapsibleTrigger asChild>
          <CardHeader className="cursor-pointer hover:bg-muted/30 transition-colors rounded-t-lg p-4">
            <div className="flex items-start sm:items-center gap-3">
              <div className="p-2 sm:p-2.5 rounded-lg bg-primary/10 border border-primary/20 flex-shrink-0">
                <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-base sm:text-lg font-semibold">Leena Insights</h2>
                  <Badge variant="outline" className="text-[10px] sm:text-xs font-normal px-1.5 py-0 sm:px-2 sm:py-0.5">
                    <Zap className="h-2.5 w-2.5 sm:h-3 sm:w-3 mr-0.5 sm:mr-1" />
                    IA
                  </Badge>
                  <Badge className="bg-amber-500/10 text-amber-600 border-amber-500/20 hover:bg-amber-500/20 text-[10px] sm:text-xs px-1.5 py-0 sm:px-2 sm:py-0.5 sm:hidden">
                    <Lock className="h-2.5 w-2.5 mr-0.5" />
                    Premium
                  </Badge>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 line-clamp-2 sm:line-clamp-1">
                  Analisis predictivo para temporadas y promociones
                </p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0 self-center">
                <Badge className="bg-amber-500/10 text-amber-600 border-amber-500/20 hover:bg-amber-500/20 hidden sm:flex">
                  <Lock className="h-3 w-3 mr-1" />
                  Premium
                </Badge>
                <ChevronDown className={cn(
                  "h-5 w-5 text-muted-foreground transition-transform duration-200",
                  isOpen && "rotate-180"
                )} />
              </div>
            </div>
          </CardHeader>
        </CollapsibleTrigger>

        <CollapsibleContent>
          <CardContent className="space-y-4 pt-0">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {insights.map((insight) => (
                <LockedInsightCard key={insight.title} {...insight} />
              ))}
            </div>

            <Card className="bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 border-primary/20">
              <CardContent className="flex flex-col sm:flex-row items-center justify-between gap-4 py-4">
                <div className="flex items-center gap-3 text-center sm:text-left">
                  <div className="p-2 rounded-full bg-primary/10">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">
                      Desbloquea el poder de Leena Insights
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Predicciones basadas en IA para maximizar tus ventas
                    </p>
                  </div>
                </div>
                <button className="px-4 py-2 text-sm font-medium rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors whitespace-nowrap">
                  Contactar Ventas
                </button>
              </CardContent>
            </Card>
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  )
}

// ==================== LEENA CARE ====================

function LeenaCareBlock({ 
  isOpen, 
  onOpenChange 
}: { 
  isOpen: boolean
  onOpenChange: (open: boolean) => void 
}) {
  return (
    <Collapsible open={isOpen} onOpenChange={onOpenChange}>
      <Card className="border-rose-500/20 bg-gradient-to-b from-rose-500/5 to-transparent h-full">
        <CollapsibleTrigger asChild>
          <CardHeader className="cursor-pointer hover:bg-muted/30 transition-colors rounded-t-lg">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20 flex-shrink-0">
                  <Heart className="h-6 w-6 text-rose-500" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-lg font-semibold flex items-center gap-2 flex-wrap">
                    Leena Care
                    <Badge variant="outline" className="text-xs font-normal">
                      <Star className="h-3 w-3 mr-1" />
                      Satisfaccion
                    </Badge>
                  </h2>
                  <p className="text-sm text-muted-foreground truncate">
                    Mide la satisfaccion y calidad de atencion
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <Badge className="bg-amber-500/10 text-amber-600 border-amber-500/20 hover:bg-amber-500/20 hidden sm:flex">
                  <Lock className="h-3 w-3 mr-1" />
                  Premium
                </Badge>
                <ChevronDown className={cn(
                  "h-5 w-5 text-muted-foreground transition-transform duration-200",
                  isOpen && "rotate-180"
                )} />
              </div>
            </div>
          </CardHeader>
        </CollapsibleTrigger>

        <CollapsibleContent>
          <CardContent className="space-y-4 pt-0">
            {/* Main Satisfaction Card */}
            <Card className="relative overflow-hidden border-rose-500/10">
              <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] z-10 flex items-center justify-center">
                <div className="flex flex-col items-center gap-2 text-center px-4">
                  <div className="p-4 rounded-full bg-muted/80 border border-border/50">
                    <Lock className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <span className="text-sm text-muted-foreground font-medium">Proximamente</span>
                  <span className="text-xs text-muted-foreground/70">Disponible en Q2 2025</span>
                </div>
              </div>

              <CardHeader className="pb-2">
                <CardTitle className="text-base opacity-60 flex items-center gap-2">
                  <Heart className="h-5 w-5 text-rose-400/50" />
                  Indice de Satisfaccion General
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-center gap-4 py-4">
                  <Frown className="h-8 w-8 text-red-400/40" />
                  <div className="flex-1 max-w-md">
                    <div className="relative h-4 bg-muted/30 rounded-full overflow-hidden">
                      <div 
                        className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-red-400/50 via-yellow-400/50 to-green-400/50"
                        style={{ width: '78%' }}
                      />
                      <div 
                        className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-background border-2 border-green-400/40 rounded-full shadow-lg flex items-center justify-center"
                        style={{ left: 'calc(78% - 12px)' }}
                      >
                        <Smile className="h-3 w-3 text-green-400/60" />
                      </div>
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-muted-foreground/50">
                      <span>Insatisfecho</span>
                      <span>Neutral</span>
                      <span>Satisfecho</span>
                    </div>
                  </div>
                  <Smile className="h-8 w-8 text-green-400/40" />
                </div>

                <div className="text-center">
                  <div className="text-4xl font-bold opacity-40">78%</div>
                  <p className="text-sm text-muted-foreground/50">Satisfaccion promedio en caja</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <SatisfactionBar value={82} label="Amabilidad del personal" />
                  <SatisfactionBar value={75} label="Tiempo de espera" />
                  <SatisfactionBar value={88} label="Resolucion de problemas" />
                  <SatisfactionBar value={71} label="Claridad en precios" />
                </div>
              </CardContent>
            </Card>

            {/* Care Metrics Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <LockedCareCard
                title="Feedback en Tiempo Real"
                description="Captura opiniones del cliente al momento del pago"
                icon={MessageSquare}
                category="Captura"
              >
                <div className="flex items-center gap-3 opacity-40">
                  <div className="flex items-center gap-1">
                    <ThumbsUp className="h-4 w-4 text-green-500" />
                    <span className="text-lg font-bold">847</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <ThumbsDown className="h-4 w-4 text-red-500" />
                    <span className="text-lg font-bold">123</span>
                  </div>
                </div>
              </LockedCareCard>

              <LockedCareCard
                title="NPS por Sucursal"
                description="Net Promoter Score detallado para cada punto de venta"
                icon={TrendingUp}
                category="Metricas"
              >
                <div className="flex items-center gap-2 opacity-40">
                  <div className="text-2xl font-bold">+42</div>
                  <Badge variant="secondary" className="text-xs">Bueno</Badge>
                </div>
              </LockedCareCard>

              <LockedCareCard
                title="Rendimiento por Cajero"
                description="Analisis de satisfaccion generada por cada empleado"
                icon={Users}
                category="Personal"
              >
                <div className="flex items-center gap-1 opacity-40">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star 
                      key={star} 
                      className={`h-4 w-4 ${star <= 4 ? 'text-amber-400 fill-amber-400' : 'text-muted'}`} 
                    />
                  ))}
                  <span className="ml-2 text-sm font-medium">4.2</span>
                </div>
              </LockedCareCard>

              <LockedCareCard
                title="Tiempo de Atencion"
                description="Correlacion entre tiempo de espera y satisfaccion"
                icon={Clock}
                category="Eficiencia"
              >
                <SatisfactionBar value={65} label="Satisfaccion vs Tiempo" />
              </LockedCareCard>

              <LockedCareCard
                title="Sentimiento en Comentarios"
                description="Analisis de IA sobre comentarios y quejas"
                icon={Meh}
                category="IA"
              >
                <div className="flex items-center justify-around opacity-40">
                  <div className="text-center">
                    <Smile className="h-5 w-5 text-green-500 mx-auto" />
                    <span className="text-xs">65%</span>
                  </div>
                  <div className="text-center">
                    <Meh className="h-5 w-5 text-yellow-500 mx-auto" />
                    <span className="text-xs">25%</span>
                  </div>
                  <div className="text-center">
                    <Frown className="h-5 w-5 text-red-500 mx-auto" />
                    <span className="text-xs">10%</span>
                  </div>
                </div>
              </LockedCareCard>

              <LockedCareCard
                title="Alertas de Insatisfaccion"
                description="Notificaciones cuando se detectan patrones negativos"
                icon={Heart}
                category="Alertas"
              >
                <div className="space-y-1 opacity-40">
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-2 h-2 rounded-full bg-red-500" />
                    <span>3 alertas activas</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-2 h-2 rounded-full bg-yellow-500" />
                    <span>5 en seguimiento</span>
                  </div>
                </div>
              </LockedCareCard>
            </div>

            {/* CTA Banner */}
            <Card className="bg-gradient-to-r from-rose-500/5 via-rose-500/10 to-rose-500/5 border-rose-500/20">
              <CardContent className="flex flex-col sm:flex-row items-center justify-between gap-4 py-4">
                <div className="flex items-center gap-3 text-center sm:text-left">
                  <div className="p-2 rounded-full bg-rose-500/10">
                    <Heart className="h-5 w-5 text-rose-500" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">
                      Conoce lo que tus clientes piensan
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Mejora la atencion con datos en tiempo real
                    </p>
                  </div>
                </div>
                <button className="px-4 py-2 text-sm font-medium rounded-lg bg-rose-500 text-white hover:bg-rose-600 transition-colors whitespace-nowrap">
                  Solicitar Demo
                </button>
              </CardContent>
            </Card>
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  )
}

// ==================== MAIN CONTAINER ====================

export function LeenaFeatures() {
  const [insightsOpen, setInsightsOpen] = useState(false)
  const [careOpen, setCareOpen] = useState(false)

  const anyOpen = insightsOpen || careOpen

  return (
    <div className={cn(
      "grid gap-6 transition-all duration-300",
      anyOpen ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-2"
    )}>
      <LeenaInsightsBlock 
        isOpen={insightsOpen} 
        onOpenChange={setInsightsOpen} 
      />
      <LeenaCareBlock 
        isOpen={careOpen} 
        onOpenChange={setCareOpen} 
      />
    </div>
  )
}
