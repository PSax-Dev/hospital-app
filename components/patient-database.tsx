"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, Calendar, Loader2 } from "lucide-react"
import { toast } from "sonner"
import api from "@/lib/api"
import type { User, PaginatedResponse } from "@/lib/types"

export default function PatientDatabase() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [dateFilter, setDateFilter] = useState("")
  const [patients, setPatients] = useState<User[]>([])
  const [allPatients, setAllPatients] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [limit] = useState(30)

  useEffect(() => {
    fetchAllPatients()
  }, [])

  const fetchAllPatients = async (page = 1) => {
    setIsLoading(true)
    try {
      const response = await api.get<PaginatedResponse<User>>(`/user?page=${page}&limit=${limit}`)
      const patientUsers = response.data.data.filter((user) => user.role === "patient")
      setPatients(patientUsers)
      setAllPatients(patientUsers)
      setCurrentPage(response.data.page)
      setTotalPages(response.data.totalPages)
      toast.success(`Loaded ${patientUsers.length} patient(s)`)
    } catch (error) {
      console.error("[v0] Fetch patients error:", error)
      toast.error("Failed to load patients. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleSearch = () => {
    if (!searchQuery && !dateFilter) {
      setPatients(allPatients)
      toast.success(`Showing all ${allPatients.length} patient(s)`)
      return
    }

    const filtered = allPatients.filter((patient) => {
      const matchesSearch =
        !searchQuery ||
        patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        patient.birthCertificateNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
        patient.patientId?.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesDate = !dateFilter || patient.dateOfBirth === dateFilter

      return matchesSearch && matchesDate
    })

    setPatients(filtered)
    toast.success(`Found ${filtered.length} patient(s)`)
  }

  const handleViewRecord = (patientId: string) => {
    router.push(`/dashboard/patient/${patientId}`)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Patient Database</CardTitle>
          <CardDescription>Search and access patient records with filters</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, ID, or birth certificate..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button onClick={handleSearch} disabled={isLoading}>
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Search"}
              </Button>
              <Button variant="outline" onClick={() => fetchAllPatients(1)} disabled={isLoading}>
                Reset
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {isLoading ? (
        <Card>
          <CardContent className="py-12">
            <div className="text-center">
              <Loader2 className="h-12 w-12 mx-auto mb-4 animate-spin text-primary" />
              <p className="text-muted-foreground">Loading patients...</p>
            </div>
          </CardContent>
        </Card>
      ) : patients.length > 0 ? (
        <div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {patients.map((patient) => (
              <Card
                key={patient.id}
                className="hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => handleViewRecord(patient.id)}
              >
                <CardHeader>
                  <CardTitle className="text-lg">{patient.name}</CardTitle>
                  <CardDescription>ID: {patient.patientId || patient.id.slice(0, 8)}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">DOB:</span>
                    <span className="font-medium">{new Date(patient.dateOfBirth).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Contact:</span>
                    <span className="font-medium">{patient.contactNumber}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Facility:</span>
                    <span className="font-medium truncate ml-2">{patient.phcFacility}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-6">
              <Button
                variant="outline"
                onClick={() => fetchAllPatients(currentPage - 1)}
                disabled={currentPage === 1 || isLoading}
              >
                Previous
              </Button>
              <span className="text-sm text-muted-foreground">
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant="outline"
                onClick={() => fetchAllPatients(currentPage + 1)}
                disabled={currentPage === totalPages || isLoading}
              >
                Next
              </Button>
            </div>
          )}
        </div>
      ) : (
        <Card>
          <CardContent className="py-12">
            <div className="text-center text-muted-foreground">
              <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No patients found. Try searching with different criteria.</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
