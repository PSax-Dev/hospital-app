"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { toast } from "sonner"
import RegisterPatient from "@/components/register-patient"
import PatientDatabase from "@/components/patient-database"
import MedicalRecords from "@/components/medical-records"
import DoctorPatientConversation from "@/components/doctor-patient-conversation"
import { DashboardSidebar, MobileMenuButton } from "@/components/dashboard-sidebar"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import api from "@/lib/api"
import type { User, PaginatedResponse } from "@/lib/types"

interface DashboardUser {
  id: string
  email: string
  role: string
  name?: string
}

export default function DashboardPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [user, setUser] = useState<DashboardUser | null>(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [selectedPatientId, setSelectedPatientId] = useState("")
  const [patients, setPatients] = useState<User[]>([])
  const [isLoadingPatients, setIsLoadingPatients] = useState(false)
  const activeTab = searchParams.get("tab") || "register-patient"

  useEffect(() => {
    const token = localStorage.getItem("token")
    const userData = localStorage.getItem("user")

    if (!token || !userData) {
      toast.error("Please login to access the dashboard")
      router.push("/")
      return
    }

    const parsedUser = JSON.parse(userData)
    const allowedRoles = ["admin", "doctor", "pharmacist"]

    if (!allowedRoles.includes(parsedUser.role)) {
      toast.error("Access denied. Staff only.")
      router.push("/")
      return
    }

    setUser(parsedUser)
  }, [router])

  useEffect(() => {
    if (activeTab === "conversations") {
      fetchAllPatients()
    }
  }, [activeTab])

  const fetchAllPatients = async () => {
    setIsLoadingPatients(true)
    try {
      const response = await api.get<PaginatedResponse<User>>(`/user?page=1&limit=500`)
      const patientUsers = response.data.data.filter((user) => user.role === "patient")
      setPatients(patientUsers)
    } catch (error) {
      console.error("[v0] Fetch patients error:", error)
      toast.error("Failed to load patients")
    } finally {
      setIsLoadingPatients(false)
    }
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex">
      <DashboardSidebar
        isMobileMenuOpen={isMobileMenuOpen}
        onMobileMenuToggle={toggleMobileMenu}
        activeTab={activeTab}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col ml-0 lg:ml-64 bg-sidebar">
        {/* Header */}
        <header className="h-16 border-b bg-white/80 backdrop-blur-md border border-white/20 shadow-lg sticky top-0 z-10 flex items-center px-4 lg:px-6">
          <MobileMenuButton onClick={toggleMobileMenu} />
          <div className="flex-1 flex items-center justify-between ml-4 lg:ml-0">
            <h1 className="text-xl lg:text-2xl font-bold text-foreground">LUDE Dashboard</h1>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-sm font-medium text-primary-foreground">
                  {user.email.charAt(0).toUpperCase()}
                </span>
              </div>
              <span className="text-sm font-medium hidden sm:inline">{user.email}</span>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 p-4 lg:p-8 overflow-auto">
          {activeTab === "register-patient" && <RegisterPatient />}
          {activeTab === "patient-database" && <PatientDatabase />}
          {activeTab === "medical-records" && <MedicalRecords />}
          {activeTab === "conversations" && (
            <div className="space-y-6">
              <div className="bg-white/80 backdrop-blur-md border border-white/20 shadow-lg rounded-lg p-6">
                <Label htmlFor="patient-select" className="text-base font-semibold">
                  Select Patient for Recording
                </Label>
                <Select value={selectedPatientId} onValueChange={setSelectedPatientId}>
                  <SelectTrigger id="patient-select" className="mt-2">
                    <SelectValue placeholder={isLoadingPatients ? "Loading patients..." : "Choose a patient"} />
                  </SelectTrigger>
                  <SelectContent>
                    {patients.map((patient) => (
                      <SelectItem key={patient.id} value={patient.patientId || ""}>
                        {patient.name} ({patient.patientId || patient.id.slice(0, 8)})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <DoctorPatientConversation patientId={selectedPatientId} />
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
