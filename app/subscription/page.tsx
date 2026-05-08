"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Check, 
  ArrowLeft, 
  Shield, 
  Zap, 
  Building2, 
  Users, 
  Video,
  Brain,
  HeadphonesIcon,
  Clock
} from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

interface Plan {
  id: string
  name: string
  description: string
  price: number
  interval: string
  features: string[]
  highlighted?: boolean
  badge?: string
  maxBranches: number | "unlimited"
  maxCameras: number | "unlimited"
}

const plans: Plan[] = [
  {
    id: "free",
    name: "Gratis",
    description: "Para probar la plataforma",
    price: 0,
    interval: "mes",
    features: [
      "1 sucursal",
      "2 cámaras",
      "Analíticas básicas",
      "Retención de datos: 7 días",
      "Soporte por email"
    ],
    maxBranches: 1,
    maxCameras: 2
  },
  {
    id: "basic",
    name: "Básico",
    description: "Para pequeños negocios",
    price: 49,
    interval: "mes",
    features: [
      "3 sucursales",
      "10 cámaras por sucursal",
      "Analíticas completas",
      "Leena Guard básico",
      "Retención de datos: 30 días",
      "Soporte prioritario"
    ],
    maxBranches: 3,
    maxCameras: 10
  },
  {
    id: "pro",
    name: "Pro",
    description: "Para negocios en crecimiento",
    price: 149,
    interval: "mes",
    features: [
      "10 sucursales",
      "25 cámaras por sucursal",
      "Analíticas avanzadas + IA",
      "Leena Guard completo",
      "Chat con Leena ilimitado",
      "Retención de datos: 90 días",
      "API access",
      "Soporte 24/7"
    ],
    highlighted: true,
    badge: "Popular",
    maxBranches: 10,
    maxCameras: 25
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "Para grandes empresas",
    price: 499,
    interval: "mes",
    features: [
      "Sucursales ilimitadas",
      "Cámaras ilimitadas",
      "Todas las funciones Pro",
      "Base de datos dedicada",
      "Integración personalizada",
      "SLA garantizado",
      "Manager de cuenta dedicado",
      "Capacitación incluida"
    ],
    maxBranches: "unlimited",
    maxCameras: "unlimited"
  }
]

export default function SubscriptionPage() {
  const router = useRouter()
  const [currentPlan, setCurrentPlan] = useState<string>("free")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchSubscription = async () => {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      
      if (user) {
        const { data: profile } = await supabase
          .from('user_profiles')
          .select('subscription_plan')
          .eq('id', user.id)
          .single()
        
        if (profile?.subscription_plan) {
          setCurrentPlan(profile.subscription_plan)
        }
      }
      setIsLoading(false)
    }

    fetchSubscription()
  }, [])

  const handleSelectPlan = (planId: string) => {
    // In production, this would redirect to Stripe checkout
    alert(`Esta función conectará con el sistema de pagos para el plan ${planId}. Por ahora es solo una demostración.`)
  }

  return (
    <main className="min-h-screen bg-background bg-gradient-dark-radial">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button variant="outline" onClick={() => router.push('/dashboard')} className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Volver
            </Button>
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
                <Shield className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-2xl font-bold">Leena</span>
            </div>
          </div>
          <ThemeToggle />
        </header>

        {/* Page Title */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            Elige tu Plan
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Escala tu negocio con analíticas de clientes impulsadas por IA. 
            Todos los planes incluyen actualizaciones gratuitas.
          </p>
        </div>

        {/* Current Plan Badge */}
        {!isLoading && (
          <div className="flex justify-center mb-8">
            <Badge variant="outline" className="text-sm px-4 py-2">
              Plan actual: <span className="font-semibold ml-1 capitalize">{currentPlan}</span>
            </Badge>
          </div>
        )}

        {/* Plans Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto">
          {plans.map((plan) => (
            <Card 
              key={plan.id}
              className={`relative flex flex-col ${
                plan.highlighted 
                  ? "border-primary shadow-lg scale-105 z-10" 
                  : ""
              } ${currentPlan === plan.id ? "ring-2 ring-primary" : ""}`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground">
                    {plan.badge}
                  </Badge>
                </div>
              )}
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="text-center mb-6">
                  <span className="text-4xl font-bold">${plan.price}</span>
                  <span className="text-muted-foreground">/{plan.interval}</span>
                </div>
                
                {/* Key limits */}
                <div className="flex justify-center gap-4 mb-4 text-sm">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Building2 className="h-4 w-4" />
                    <span>
                      {plan.maxBranches === "unlimited" ? "∞" : plan.maxBranches}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Video className="h-4 w-4" />
                    <span>
                      {plan.maxCameras === "unlimited" ? "∞" : plan.maxCameras}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2.5">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full" 
                  variant={currentPlan === plan.id ? "outline" : plan.highlighted ? "default" : "secondary"}
                  disabled={currentPlan === plan.id}
                  onClick={() => handleSelectPlan(plan.id)}
                >
                  {currentPlan === plan.id ? "Plan Actual" : "Seleccionar"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Features Comparison */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">
            Todo lo que incluye Leena
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="font-semibold">Análisis de Clientes</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Demografía, flujo de clientes, tiempos de permanencia y patrones de comportamiento.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
                    <Shield className="h-5 w-5 text-red-600 dark:text-red-400" />
                  </div>
                  <h3 className="font-semibold">Leena Guard</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Detección de personas sospechosas y armas con AWS Rekognition en tiempo real.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
                    <Brain className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <h3 className="font-semibold">Chat con IA</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Asistente inteligente para consultas sobre tus datos y recomendaciones.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                    <Zap className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <h3 className="font-semibold">Tiempo Real</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Alertas instantáneas y actualizaciones en vivo desde todas tus sucursales.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                    <Clock className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <h3 className="font-semibold">Histórico</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Accede a datos históricos para análisis de tendencias y comparativas.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-cyan-100 dark:bg-cyan-900/30 rounded-lg">
                    <HeadphonesIcon className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
                  </div>
                  <h3 className="font-semibold">Soporte Dedicado</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Equipo de soporte disponible para ayudarte con cualquier consulta.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ or Contact */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground">
            ¿Tienes preguntas? {" "}
            <a href="mailto:ventas@leena.ai" className="text-primary hover:underline">
              Contacta a nuestro equipo de ventas
            </a>
          </p>
        </div>
      </div>
    </main>
  )
}
