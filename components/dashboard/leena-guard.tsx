"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { 
  Shield, 
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  Camera,
  UserX,
  Swords,
  Eye,
  Plus,
  Search,
  Bell,
  ChevronDown,
  Clock,
  MapPin,
  Upload,
  Trash2,
  Edit,
  CheckCircle2,
  XCircle,
  AlertCircle
} from "lucide-react"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { cn } from "@/lib/utils"
import { createClient } from "@/lib/supabase/client"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"

// Types
interface Shoplifter {
  id: string
  first_name: string | null
  last_name: string | null
  alias: string | null
  description: string | null
  danger_level: 'low' | 'medium' | 'high' | 'critical'
  status: 'active' | 'inactive' | 'arrested'
  face_image_url: string | null
  incidents_count: number
  last_seen_at: string | null
  last_seen_location: string | null
  created_at: string
}

interface GuardIncident {
  id: string
  incident_type: 'shoplifter_detected' | 'weapon_detected' | 'suspicious_behavior' | 'theft_attempt'
  shoplifter_id: string | null
  branch_id: string
  branch_name: string | null
  camera_id: string | null
  camera_location: string | null
  confidence_score: number | null
  image_url: string | null
  weapon_type: string | null
  status: 'pending' | 'reviewed' | 'false_positive' | 'confirmed' | 'resolved'
  detected_at: string
  shoplifter?: Shoplifter
}

// Helper Components
function DangerBadge({ level }: { level: string }) {
  const config = {
    low: { color: "bg-blue-500/10 text-blue-600 border-blue-500/20", label: "Bajo" },
    medium: { color: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20", label: "Medio" },
    high: { color: "bg-orange-500/10 text-orange-600 border-orange-500/20", label: "Alto" },
    critical: { color: "bg-red-500/10 text-red-600 border-red-500/20", label: "Critico" },
  }
  const { color, label } = config[level as keyof typeof config] || config.medium
  return <Badge className={color}>{label}</Badge>
}

function StatusBadge({ status }: { status: string }) {
  const config = {
    active: { color: "bg-red-500/10 text-red-600 border-red-500/20", label: "Activo" },
    inactive: { color: "bg-gray-500/10 text-gray-600 border-gray-500/20", label: "Inactivo" },
    arrested: { color: "bg-green-500/10 text-green-600 border-green-500/20", label: "Arrestado" },
  }
  const { color, label } = config[status as keyof typeof config] || config.active
  return <Badge className={color}>{label}</Badge>
}

function IncidentTypeBadge({ type }: { type: string }) {
  const config = {
    shoplifter_detected: { color: "bg-orange-500/10 text-orange-600", icon: UserX, label: "Mechero Detectado" },
    weapon_detected: { color: "bg-red-500/10 text-red-600", icon: Swords, label: "Arma Detectada" },
    suspicious_behavior: { color: "bg-yellow-500/10 text-yellow-600", icon: Eye, label: "Comportamiento Sospechoso" },
    theft_attempt: { color: "bg-purple-500/10 text-purple-600", icon: AlertTriangle, label: "Intento de Robo" },
  }
  const { color, icon: Icon, label } = config[type as keyof typeof config] || config.shoplifter_detected
  return (
    <Badge className={cn(color, "flex items-center gap-1")}>
      <Icon className="h-3 w-3" />
      {label}
    </Badge>
  )
}

function IncidentStatusBadge({ status }: { status: string }) {
  const config = {
    pending: { color: "bg-yellow-500/10 text-yellow-600", icon: Clock, label: "Pendiente" },
    reviewed: { color: "bg-blue-500/10 text-blue-600", icon: Eye, label: "Revisado" },
    false_positive: { color: "bg-gray-500/10 text-gray-600", icon: XCircle, label: "Falso Positivo" },
    confirmed: { color: "bg-orange-500/10 text-orange-600", icon: AlertCircle, label: "Confirmado" },
    resolved: { color: "bg-green-500/10 text-green-600", icon: CheckCircle2, label: "Resuelto" },
  }
  const { color, icon: Icon, label } = config[status as keyof typeof config] || config.pending
  return (
    <Badge className={cn(color, "flex items-center gap-1")}>
      <Icon className="h-3 w-3" />
      {label}
    </Badge>
  )
}

// Add Shoplifter Dialog
function AddShoplifterDialog({ onSuccess }: { onSuccess: () => void }) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    alias: "",
    description: "",
    danger_level: "medium" as const,
    face_image_url: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    const supabase = createClient()
    const { error } = await supabase
      .from('shoplifters')
      .insert([formData])
    
    setLoading(false)
    
    if (!error) {
      setOpen(false)
      setFormData({
        first_name: "",
        last_name: "",
        alias: "",
        description: "",
        danger_level: "medium",
        face_image_url: "",
      })
      onSuccess()
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="gap-2">
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Agregar Persona</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Registrar Nueva Persona</DialogTitle>
          <DialogDescription>
            Agrega una persona a la base de datos de mecheros para reconocimiento facial.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Nombre</label>
              <Input
                placeholder="Juan"
                value={formData.first_name}
                onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Apellido</label>
              <Input
                placeholder="Perez"
                value={formData.last_name}
                onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Alias (opcional)</label>
            <Input
              placeholder="El Rapido"
              value={formData.alias}
              onChange={(e) => setFormData({ ...formData, alias: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Nivel de Peligrosidad</label>
            <Select
              value={formData.danger_level}
              onValueChange={(value: 'low' | 'medium' | 'high' | 'critical') => 
                setFormData({ ...formData, danger_level: value })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Bajo</SelectItem>
                <SelectItem value="medium">Medio</SelectItem>
                <SelectItem value="high">Alto</SelectItem>
                <SelectItem value="critical">Critico</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Descripcion</label>
            <Textarea
              placeholder="Descripcion fisica, modus operandi, etc."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">URL de Imagen Facial</label>
            <div className="flex gap-2">
              <Input
                placeholder="https://..."
                value={formData.face_image_url}
                onChange={(e) => setFormData({ ...formData, face_image_url: e.target.value })}
              />
              <Button type="button" variant="outline" size="icon">
                <Upload className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              La imagen sera procesada con AWS Rekognition para reconocimiento facial
            </p>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Guardando..." : "Guardar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

// Shoplifters List Component
function ShopliftersList() {
  const [shoplifters, setShoplifters] = useState<Shoplifter[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

  const fetchShoplifters = async () => {
    setLoading(true)
    const supabase = createClient()
    const { data, error } = await supabase
      .from('shoplifters')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (!error && data) {
      setShoplifters(data)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchShoplifters()
  }, [])

  const filteredShoplifters = shoplifters.filter(s => {
    const searchLower = searchTerm.toLowerCase()
    return (
      s.first_name?.toLowerCase().includes(searchLower) ||
      s.last_name?.toLowerCase().includes(searchLower) ||
      s.alias?.toLowerCase().includes(searchLower)
    )
  })

  const handleDelete = async (id: string) => {
    const supabase = createClient()
    await supabase.from('shoplifters').delete().eq('id', id)
    fetchShoplifters()
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por nombre o alias..."
            className="pl-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <AddShoplifterDialog onSuccess={fetchShoplifters} />
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      ) : filteredShoplifters.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-8">
            <UserX className="h-12 w-12 text-muted-foreground/50 mb-4" />
            <p className="text-muted-foreground text-center">
              {searchTerm ? "No se encontraron resultados" : "No hay personas registradas"}
            </p>
            <p className="text-xs text-muted-foreground/70 text-center mt-1">
              Agrega personas a la base de datos para iniciar el reconocimiento facial
            </p>
          </CardContent>
        </Card>
      ) : (
        <ScrollArea className="h-[400px]">
          <div className="space-y-3">
            {filteredShoplifters.map((person) => (
              <Card key={person.id} className="hover:bg-muted/30 transition-colors">
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-14 w-14 border-2 border-border">
                      <AvatarImage src={person.face_image_url || undefined} />
                      <AvatarFallback className="bg-muted">
                        {person.first_name?.[0]}{person.last_name?.[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-medium">
                            {person.first_name} {person.last_name}
                            {person.alias && (
                              <span className="text-muted-foreground font-normal"> &quot;{person.alias}&quot;</span>
                            )}
                          </h4>
                          <p className="text-sm text-muted-foreground line-clamp-1">
                            {person.description || "Sin descripcion"}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <DangerBadge level={person.danger_level} />
                          <StatusBadge status={person.status} />
                        </div>
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <AlertTriangle className="h-3 w-3" />
                          {person.incidents_count} incidentes
                        </span>
                        {person.last_seen_at && (
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            Visto: {new Date(person.last_seen_at).toLocaleDateString('es-ES')}
                          </span>
                        )}
                        {person.last_seen_location && (
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {person.last_seen_location}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-destructive hover:text-destructive"
                        onClick={() => handleDelete(person.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </ScrollArea>
      )}
    </div>
  )
}

// Incidents List Component
function IncidentsList() {
  const [incidents, setIncidents] = useState<GuardIncident[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<string>("all")

  useEffect(() => {
    const fetchIncidents = async () => {
      setLoading(true)
      const supabase = createClient()
      let query = supabase
        .from('guard_incidents')
        .select(`
          *,
          shoplifter:shoplifters(*)
        `)
        .order('detected_at', { ascending: false })
        .limit(50)

      if (filter !== "all") {
        query = query.eq('incident_type', filter)
      }

      const { data, error } = await query

      if (!error && data) {
        setIncidents(data)
      }
      setLoading(false)
    }

    fetchIncidents()
  }, [filter])

  const updateIncidentStatus = async (id: string, newStatus: string) => {
    const supabase = createClient()
    await supabase
      .from('guard_incidents')
      .update({ status: newStatus, reviewed_at: new Date().toISOString() })
      .eq('id', id)
    
    setIncidents(prev => 
      prev.map(inc => inc.id === id ? { ...inc, status: newStatus as GuardIncident['status'] } : inc)
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue placeholder="Filtrar por tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los tipos</SelectItem>
            <SelectItem value="shoplifter_detected">Mechero Detectado</SelectItem>
            <SelectItem value="weapon_detected">Arma Detectada</SelectItem>
            <SelectItem value="suspicious_behavior">Comportamiento Sospechoso</SelectItem>
            <SelectItem value="theft_attempt">Intento de Robo</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      ) : incidents.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-8">
            <ShieldCheck className="h-12 w-12 text-green-500/50 mb-4" />
            <p className="text-muted-foreground text-center">
              No hay incidentes registrados
            </p>
            <p className="text-xs text-muted-foreground/70 text-center mt-1">
              Los incidentes apareceran aqui cuando se detecten
            </p>
          </CardContent>
        </Card>
      ) : (
        <ScrollArea className="h-[400px]">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tipo</TableHead>
                <TableHead>Ubicacion</TableHead>
                <TableHead>Confianza</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Fecha</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {incidents.map((incident) => (
                <TableRow key={incident.id}>
                  <TableCell>
                    <IncidentTypeBadge type={incident.incident_type} />
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <p className="font-medium">{incident.branch_name || incident.branch_id}</p>
                      <p className="text-xs text-muted-foreground">{incident.camera_location}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    {incident.confidence_score && (
                      <span className={cn(
                        "font-medium",
                        incident.confidence_score >= 90 ? "text-green-600" :
                        incident.confidence_score >= 70 ? "text-yellow-600" : "text-red-600"
                      )}>
                        {incident.confidence_score}%
                      </span>
                    )}
                  </TableCell>
                  <TableCell>
                    <IncidentStatusBadge status={incident.status} />
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {new Date(incident.detected_at).toLocaleString('es-ES', {
                      day: '2-digit',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      {incident.status === 'pending' && (
                        <>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="text-green-600 hover:text-green-700"
                            onClick={() => updateIncidentStatus(incident.id, 'confirmed')}
                          >
                            Confirmar
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="text-muted-foreground"
                            onClick={() => updateIncidentStatus(incident.id, 'false_positive')}
                          >
                            Falso +
                          </Button>
                        </>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      )}
    </div>
  )
}

// Stats Overview Component
function GuardStats() {
  const [stats, setStats] = useState({
    totalShoplifters: 0,
    activeShoplifters: 0,
    totalIncidents: 0,
    pendingIncidents: 0,
    weaponDetections: 0,
    todayAlerts: 0,
  })

  useEffect(() => {
    const fetchStats = async () => {
      const supabase = createClient()
      
      const [shopliftersRes, incidentsRes, weaponsRes, todayRes] = await Promise.all([
        supabase.from('shoplifters').select('id, status'),
        supabase.from('guard_incidents').select('id, status'),
        supabase.from('guard_incidents').select('id').eq('incident_type', 'weapon_detected'),
        supabase.from('guard_incidents').select('id').gte('detected_at', new Date().toISOString().split('T')[0])
      ])

      const shoplifters = shopliftersRes.data || []
      const incidents = incidentsRes.data || []

      setStats({
        totalShoplifters: shoplifters.length,
        activeShoplifters: shoplifters.filter(s => s.status === 'active').length,
        totalIncidents: incidents.length,
        pendingIncidents: incidents.filter(i => i.status === 'pending').length,
        weaponDetections: weaponsRes.data?.length || 0,
        todayAlerts: todayRes.data?.length || 0,
      })
    }

    fetchStats()
  }, [])

  const statCards = [
    { 
      label: "Personas Registradas", 
      value: stats.totalShoplifters, 
      icon: UserX,
      subValue: `${stats.activeShoplifters} activos`,
      color: "text-orange-500" 
    },
    { 
      label: "Incidentes Totales", 
      value: stats.totalIncidents, 
      icon: AlertTriangle,
      subValue: `${stats.pendingIncidents} pendientes`,
      color: "text-yellow-500" 
    },
    { 
      label: "Armas Detectadas", 
      value: stats.weaponDetections, 
      icon: Swords,
      subValue: "Todo el tiempo",
      color: "text-red-500" 
    },
    { 
      label: "Alertas Hoy", 
      value: stats.todayAlerts, 
      icon: Bell,
      subValue: new Date().toLocaleDateString('es-ES'),
      color: "text-blue-500" 
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {statCards.map((stat) => (
        <Card key={stat.label}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <stat.icon className={cn("h-5 w-5", stat.color)} />
              <span className="text-2xl font-bold">{stat.value}</span>
            </div>
            <p className="text-sm font-medium mt-2">{stat.label}</p>
            <p className="text-xs text-muted-foreground">{stat.subValue}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

// Main Component
export function LeenaGuard() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <Card className="border-red-500/20 bg-gradient-to-b from-red-500/5 to-transparent">
        <CollapsibleTrigger asChild>
          <CardHeader className="cursor-pointer hover:bg-muted/30 transition-colors rounded-t-lg">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/20 flex-shrink-0">
                  <Shield className="h-6 w-6 text-red-500" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-lg font-semibold flex items-center gap-2 flex-wrap">
                    Leena Guard
                    <Badge variant="outline" className="text-xs font-normal">
                      <ShieldAlert className="h-3 w-3 mr-1" />
                      Seguridad
                    </Badge>
                  </h2>
                  <p className="text-sm text-muted-foreground truncate">
                    Reconocimiento de mecheros y deteccion de armas con AWS Rekognition
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <Badge className="bg-red-500/10 text-red-600 border-red-500/20 hover:bg-red-500/20 hidden sm:flex">
                  <Camera className="h-3 w-3 mr-1" />
                  IA Vision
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
          <CardContent className="space-y-6 pt-0">
            {/* Stats Overview */}
            <GuardStats />

            {/* Tabs for Shoplifters and Incidents */}
            <Tabs defaultValue="shoplifters" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="shoplifters" className="gap-2">
                  <UserX className="h-4 w-4" />
                  <span className="hidden sm:inline">Base de Datos</span>
                  <span className="sm:hidden">Personas</span>
                </TabsTrigger>
                <TabsTrigger value="incidents" className="gap-2">
                  <AlertTriangle className="h-4 w-4" />
                  <span className="hidden sm:inline">Incidentes</span>
                  <span className="sm:hidden">Alertas</span>
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="shoplifters" className="mt-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Base de Datos de Personas</CardTitle>
                    <CardDescription>
                      Personas registradas para reconocimiento facial. Esta base de datos es compartida con todos los clientes del sistema.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ShopliftersList />
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="incidents" className="mt-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Historial de Incidentes</CardTitle>
                    <CardDescription>
                      Detecciones de mecheros y armas en tiempo real por AWS Rekognition.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <IncidentsList />
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Info Card about AWS Rekognition */}
            <Card className="bg-gradient-to-r from-red-500/5 via-red-500/10 to-red-500/5 border-red-500/20">
              <CardContent className="flex flex-col sm:flex-row items-center justify-between gap-4 py-4">
                <div className="flex items-center gap-3 text-center sm:text-left">
                  <div className="p-2 rounded-full bg-red-500/10">
                    <Shield className="h-5 w-5 text-red-500" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">
                      Powered by AWS Rekognition
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Reconocimiento facial y deteccion de objetos en tiempo real
                    </p>
                  </div>
                </div>
                <Button variant="outline" className="border-red-500/20 text-red-600 hover:bg-red-500/10">
                  Configurar Camaras
                </Button>
              </CardContent>
            </Card>
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  )
}
