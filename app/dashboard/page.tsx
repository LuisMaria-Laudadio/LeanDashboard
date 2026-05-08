"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { DashboardHeader } from "@/components/dashboard/header"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { GenderChart } from "@/components/dashboard/gender-chart"
import { AgeChart } from "@/components/dashboard/age-chart"
import { TimeChart } from "@/components/dashboard/time-chart"
import { Heatmap } from "@/components/dashboard/heatmap"
import { StayTimeByGender } from "@/components/dashboard/stay-time-by-gender"
import { WeeklyGenderAgeChart } from "@/components/dashboard/weekly-gender-age-chart"
import { BranchesOverview } from "@/components/dashboard/branches-overview"
import { LeenaFeatures } from "@/components/dashboard/leena-features"
import { LeenaGuard } from "@/components/dashboard/leena-guard"
import { UserMenu } from "@/components/dashboard/user-menu"
import { LeenaChat, LeenaChatButton } from "@/components/dashboard/leena-chat"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Shield } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

interface UserData {
  email: string
  fullName?: string
  avatarUrl?: string
  subscriptionPlan?: string
}

export default function DashboardPage() {
  const [selectedBranch, setSelectedBranch] = useState<string | null>(null)
  const [view, setView] = useState<"overview" | "detail">("overview")
  const [user, setUser] = useState<UserData | null>(null)
  const [isChatOpen, setIsChatOpen] = useState(false)

  useEffect(() => {
    const fetchUser = async () => {
      const supabase = createClient()
      const { data: { user: authUser } } = await supabase.auth.getUser()
      
      if (authUser) {
        // Try to get profile data
        const { data: profile } = await supabase
          .from('user_profiles')
          .select('full_name, avatar_url, subscription_plan')
          .eq('id', authUser.id)
          .single()

        setUser({
          email: authUser.email || '',
          fullName: profile?.full_name || authUser.user_metadata?.full_name,
          avatarUrl: profile?.avatar_url,
          subscriptionPlan: profile?.subscription_plan || 'free',
        })
      }
    }

    fetchUser()
  }, [])

  const handleSelectBranch = (branchId: string | null) => {
    setSelectedBranch(branchId)
    if (branchId) {
      setView("detail")
    }
  }

  const handleBackToOverview = () => {
    setSelectedBranch(null)
    setView("overview")
  }

  const branchNames: Record<string, string> = {
    "1": "Sucursal Centro",
    "2": "Sucursal Norte",
    "3": "Sucursal Sur",
    "4": "Sucursal Este",
    "5": "Sucursal Oeste",
    "6": "Sucursal Mall Central",
  }

  return (
    <main className="min-h-screen bg-background bg-gradient-dark-radial">
      <div className="container mx-auto px-4 py-8">
        {view === "overview" ? (
          <>
            <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
                  <Shield className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                    Leena Dashboard
                  </h1>
                  <p className="text-muted-foreground text-sm">
                    Vista general de todas tus sucursales
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <ThemeToggle />
                {user && (
                  <UserMenu 
                    user={user} 
                    onOpenChat={() => setIsChatOpen(true)} 
                  />
                )}
              </div>
            </header>
            <BranchesOverview 
              onSelectBranch={handleSelectBranch} 
              selectedBranch={selectedBranch} 
            />
          </>
        ) : (
          <>
            <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                <Button variant="outline" onClick={handleBackToOverview} className="gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  Volver
                </Button>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold">
                    {selectedBranch ? branchNames[selectedBranch] : "Dashboard"}
                  </h1>
                  <p className="text-sm text-muted-foreground">Vista detallada de la sucursal</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <ThemeToggle />
                {user && (
                  <UserMenu 
                    user={user} 
                    onOpenChat={() => setIsChatOpen(true)} 
                  />
                )}
              </div>
            </header>
            
            <DashboardHeader />
            
            {/* Stats Overview */}
            <StatsCards />
            
            {/* Charts Grid */}
            <div className="grid gap-6 mt-6 lg:grid-cols-2">
              <GenderChart />
              <AgeChart />
            </div>

            {/* Stay Time & Conversion by Gender */}
            <div className="mt-6">
              <StayTimeByGender />
            </div>

            {/* Weekly Gender & Age Distribution */}
            <div className="mt-6">
              <WeeklyGenderAgeChart />
            </div>
            
            {/* Time Distribution */}
            <div className="mt-6">
              <TimeChart />
            </div>
            
            {/* Heatmap */}
            <div className="mt-6">
              <Heatmap />
            </div>

            {/* Leena Guard - Security System */}
            <div className="mt-8">
              <LeenaGuard />
            </div>

            {/* Leena Features - Premium Locked Blocks */}
            <div className="mt-8">
              <LeenaFeatures />
            </div>
          </>
        )}
      </div>

      {/* Leena Chat */}
      {isChatOpen ? (
        <LeenaChat isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      ) : (
        <LeenaChatButton onClick={() => setIsChatOpen(true)} />
      )}
    </main>
  )
}
