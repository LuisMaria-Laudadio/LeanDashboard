"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { 
  Users, 
  Clock, 
  ShoppingCart, 
  MapPin,
  ChevronRight,
  Building2,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Video,
  VideoOff
} from "lucide-react"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

interface CameraInfo {
  total: number
  online: number
}

interface BranchData {
  id: string
  branchId: string
  name: string
  location: string
  status: "online" | "offline"
  totalClients: number
  clientsChange: number
  avgTime: number
  timeChange: number
  conversionRate: number
  conversionChange: number
  topGender: "male" | "female"
  genderPercentage: number
  topAgeGroup: string
  agePercentage: number
  topZone: string
  peakDay: string
  cameras: CameraInfo
}

const initialBranchesData: BranchData[] = [
  {
    id: "1",
    branchId: "SUC-001",
    name: "Sucursal Centro",
    location: "Av. Principal 123",
    status: "online",
    totalClients: 720,
    clientsChange: 12.5,
    avgTime: 24,
    timeChange: 3,
    conversionRate: 42,
    conversionChange: 8.3,
    topGender: "male",
    genderPercentage: 58,
    topAgeGroup: "25-30",
    agePercentage: 32,
    topZone: "Entrada Principal",
    peakDay: "Sábado",
    cameras: { total: 8, online: 8 }
  },
  {
    id: "2",
    branchId: "SUC-002",
    name: "Sucursal Norte",
    location: "Calle Norte 456",
    status: "online",
    totalClients: 580,
    clientsChange: 8.2,
    avgTime: 28,
    timeChange: 5,
    conversionRate: 38,
    conversionChange: -2.1,
    topGender: "female",
    genderPercentage: 54,
    topAgeGroup: "31-40",
    agePercentage: 28,
    topZone: "Zona de Productos",
    peakDay: "Viernes",
    cameras: { total: 6, online: 5 }
  },
  {
    id: "3",
    branchId: "SUC-003",
    name: "Sucursal Sur",
    location: "Av. Sur 789",
    status: "online",
    totalClients: 450,
    clientsChange: -3.5,
    avgTime: 22,
    timeChange: -2,
    conversionRate: 45,
    conversionChange: 5.7,
    topGender: "male",
    genderPercentage: 52,
    topAgeGroup: "18-24",
    agePercentage: 35,
    topZone: "Zona de Ofertas",
    peakDay: "Domingo",
    cameras: { total: 4, online: 4 }
  },
  {
    id: "4",
    branchId: "SUC-004",
    name: "Sucursal Este",
    location: "Calle Este 321",
    status: "offline",
    totalClients: 0,
    clientsChange: 0,
    avgTime: 0,
    timeChange: 0,
    conversionRate: 0,
    conversionChange: 0,
    topGender: "male",
    genderPercentage: 0,
    topAgeGroup: "-",
    agePercentage: 0,
    topZone: "-",
    peakDay: "-",
    cameras: { total: 5, online: 0 }
  },
  {
    id: "5",
    branchId: "SUC-005",
    name: "Sucursal Oeste",
    location: "Av. Oeste 654",
    status: "online",
    totalClients: 620,
    clientsChange: 15.8,
    avgTime: 26,
    timeChange: 4,
    conversionRate: 41,
    conversionChange: 3.2,
    topGender: "female",
    genderPercentage: 56,
    topAgeGroup: "25-30",
    agePercentage: 30,
    topZone: "Caja Registradora",
    peakDay: "Sábado",
    cameras: { total: 6, online: 6 }
  },
  {
    id: "6",
    branchId: "SUC-006",
    name: "Sucursal Mall Central",
    location: "Mall Central, Local 45",
    status: "online",
    totalClients: 890,
    clientsChange: 22.3,
    avgTime: 32,
    timeChange: 8,
    conversionRate: 52,
    conversionChange: 12.5,
    topGender: "female",
    genderPercentage: 62,
    topAgeGroup: "25-30",
    agePercentage: 38,
    topZone: "Vitrina Principal",
    peakDay: "Sábado",
    cameras: { total: 10, online: 9 }
  },
]

interface BranchesOverviewProps {
  onSelectBranch: (branchId: string | null) => void
  selectedBranch: string | null
}

export function BranchesOverview({ onSelectBranch, selectedBranch }: BranchesOverviewProps) {
  const [branches, setBranches] = useState<BranchData[]>(initialBranchesData)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newBranch, setNewBranch] = useState({
    branchId: "",
    name: "",
    location: "",
    city: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const totalClients = branches.reduce((acc, b) => acc + b.totalClients, 0)
  const onlineBranches = branches.filter(b => b.status === "online")
  const avgConversion = onlineBranches.length > 0 
    ? onlineBranches.reduce((acc, b) => acc + b.conversionRate, 0) / onlineBranches.length 
    : 0
  const totalCameras = branches.reduce((acc, b) => acc + b.cameras.total, 0)
  const onlineCameras = branches.reduce((acc, b) => acc + b.cameras.online, 0)

  const handleAddBranch = async () => {
    if (!newBranch.branchId || !newBranch.name) {
      setError("El ID y nombre son requeridos")
      return
    }

    // Check if ID already exists
    if (branches.some(b => b.branchId === newBranch.branchId)) {
      setError("Ya existe una sucursal con este ID")
      return
    }

    setIsLoading(true)
    setError(null)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500))

    const newBranchData: BranchData = {
      id: String(branches.length + 1),
      branchId: newBranch.branchId,
      name: newBranch.name,
      location: newBranch.location || "Sin dirección",
      status: "offline",
      totalClients: 0,
      clientsChange: 0,
      avgTime: 0,
      timeChange: 0,
      conversionRate: 0,
      conversionChange: 0,
      topGender: "male",
      genderPercentage: 0,
      topAgeGroup: "-",
      agePercentage: 0,
      topZone: "-",
      peakDay: "-",
      cameras: { total: 0, online: 0 }
    }

    setBranches([...branches, newBranchData])
    setNewBranch({ branchId: "", name: "", location: "", city: "" })
    setIsAddDialogOpen(false)
    setIsLoading(false)
  }

  const CameraIndicator = ({ cameras }: { cameras: CameraInfo }) => {
    const allOnline = cameras.online === cameras.total && cameras.total > 0
    const someOffline = cameras.online < cameras.total && cameras.online > 0
    const allOffline = cameras.online === 0

    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className={`flex items-center gap-1 text-xs px-1.5 py-0.5 rounded-full ${
              allOnline 
                ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" 
                : someOffline 
                ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                : "bg-muted text-muted-foreground"
            }`}>
              {allOffline ? (
                <VideoOff className="h-3 w-3" />
              ) : (
                <Video className="h-3 w-3" />
              )}
              <span>{cameras.online}/{cameras.total}</span>
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>{cameras.online} de {cameras.total} cámaras activas</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    )
  }

  return (
    <div className="space-y-6">
      {/* Resumen General */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-xl">
                <Building2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Sucursales Activas</p>
                <p className="text-2xl font-bold">{onlineBranches.length} / {branches.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-500/10 rounded-xl">
                <Users className="h-6 w-6 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Clientes Totales Hoy</p>
                <p className="text-2xl font-bold">{totalClients.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-500/10 rounded-xl">
                <ShoppingCart className="h-6 w-6 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Conversión Promedio</p>
                <p className="text-2xl font-bold">{avgConversion.toFixed(1)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-cyan-500/10 rounded-xl">
                <Video className="h-6 w-6 text-cyan-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Cámaras Activas</p>
                <p className="text-2xl font-bold">{onlineCameras} / {totalCameras}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Lista de Sucursales */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Todas las Sucursales
          </CardTitle>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Agregar Sucursal
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Agregar Nueva Sucursal</DialogTitle>
                <DialogDescription>
                  Ingresa el ID único de la sucursal para vincularla a tu cuenta. 
                  Este ID te lo proporciona el equipo de instalación.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="branchId">ID de Sucursal *</Label>
                  <Input
                    id="branchId"
                    placeholder="Ej: SUC-007, LOCAL-123"
                    value={newBranch.branchId}
                    onChange={(e) => setNewBranch({ ...newBranch, branchId: e.target.value.toUpperCase() })}
                  />
                  <p className="text-xs text-muted-foreground">
                    Este es el ID único asignado a tu sucursal
                  </p>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="name">Nombre de la Sucursal *</Label>
                  <Input
                    id="name"
                    placeholder="Ej: Sucursal Centro"
                    value={newBranch.name}
                    onChange={(e) => setNewBranch({ ...newBranch, name: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="location">Dirección</Label>
                  <Input
                    id="location"
                    placeholder="Ej: Av. Principal 123"
                    value={newBranch.location}
                    onChange={(e) => setNewBranch({ ...newBranch, location: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="city">Ciudad</Label>
                  <Input
                    id="city"
                    placeholder="Ej: Ciudad de México"
                    value={newBranch.city}
                    onChange={(e) => setNewBranch({ ...newBranch, city: e.target.value })}
                  />
                </div>
                {error && (
                  <p className="text-sm text-destructive">{error}</p>
                )}
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button onClick={handleAddBranch} disabled={isLoading}>
                  {isLoading ? "Agregando..." : "Agregar Sucursal"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {branches.map((branch) => (
              <Card 
                key={branch.id} 
                className={`cursor-pointer transition-all hover:shadow-md ${
                  branch.status === "offline" ? "opacity-60" : ""
                } ${selectedBranch === branch.id ? "ring-2 ring-primary" : ""}`}
                onClick={() => branch.status === "online" && onSelectBranch(branch.id)}
              >
                <CardContent className="pt-4">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold">{branch.name}</h3>
                        <Badge variant={branch.status === "online" ? "default" : "secondary"}>
                          {branch.status === "online" ? "Activa" : "Offline"}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {branch.location}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 mt-1.5">
                        <Badge variant="outline" className="text-xs font-mono">
                          {branch.branchId}
                        </Badge>
                        <CameraIndicator cameras={branch.cameras} />
                      </div>
                    </div>
                    {branch.status === "online" && (
                      <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    )}
                  </div>

                  {branch.status === "online" ? (
                    <>
                      {/* Métricas principales */}
                      <div className="grid grid-cols-3 gap-3 mb-4">
                        <div className="text-center p-2 bg-muted/50 rounded-lg">
                          <Users className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                          <p className="text-lg font-bold">{branch.totalClients}</p>
                          <p className="text-xs text-muted-foreground">Clientes</p>
                          <div className={`flex items-center justify-center gap-0.5 text-xs ${
                            branch.clientsChange >= 0 ? "text-green-600" : "text-red-600"
                          }`}>
                            {branch.clientsChange >= 0 ? (
                              <ArrowUpRight className="h-3 w-3" />
                            ) : (
                              <ArrowDownRight className="h-3 w-3" />
                            )}
                            {Math.abs(branch.clientsChange)}%
                          </div>
                        </div>
                        <div className="text-center p-2 bg-muted/50 rounded-lg">
                          <Clock className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                          <p className="text-lg font-bold">{branch.avgTime}m</p>
                          <p className="text-xs text-muted-foreground">Tiempo</p>
                          <div className={`flex items-center justify-center gap-0.5 text-xs ${
                            branch.timeChange >= 0 ? "text-green-600" : "text-red-600"
                          }`}>
                            {branch.timeChange >= 0 ? (
                              <ArrowUpRight className="h-3 w-3" />
                            ) : (
                              <ArrowDownRight className="h-3 w-3" />
                            )}
                            {Math.abs(branch.timeChange)}m
                          </div>
                        </div>
                        <div className="text-center p-2 bg-muted/50 rounded-lg">
                          <ShoppingCart className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                          <p className="text-lg font-bold">{branch.conversionRate}%</p>
                          <p className="text-xs text-muted-foreground">Conversión</p>
                          <div className={`flex items-center justify-center gap-0.5 text-xs ${
                            branch.conversionChange >= 0 ? "text-green-600" : "text-red-600"
                          }`}>
                            {branch.conversionChange >= 0 ? (
                              <ArrowUpRight className="h-3 w-3" />
                            ) : (
                              <ArrowDownRight className="h-3 w-3" />
                            )}
                            {Math.abs(branch.conversionChange)}%
                          </div>
                        </div>
                      </div>

                      {/* Insights rápidos */}
                      <div className="space-y-2 text-sm border-t pt-3">
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Género predominante:</span>
                          <Badge variant="outline" className={branch.topGender === "male" ? "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800" : "bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-900/30 dark:text-pink-300 dark:border-pink-800"}>
                            {branch.topGender === "male" ? "Hombres" : "Mujeres"} ({branch.genderPercentage}%)
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Edad principal:</span>
                          <Badge variant="outline">{branch.topAgeGroup} ({branch.agePercentage}%)</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Zona más activa:</span>
                          <span className="font-medium truncate max-w-[120px]">{branch.topZone}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Día pico:</span>
                          <span className="font-medium">{branch.peakDay}</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-6 text-muted-foreground">
                      <p>Sucursal sin conexión</p>
                      <p className="text-xs mt-1">Los datos no están disponibles</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
