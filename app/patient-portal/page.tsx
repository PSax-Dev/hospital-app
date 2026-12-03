"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LogOut, Calendar, MapPin, Phone, FileText, Loader2 } from "lucide-react"
import { toast } from "sonner"
import api from "@/lib/api"
import type { MedicalRecord, PaginatedResponse } from "@/lib/types"

interface Patient {
  id: string
  email: string
  role: string
  name: string
  dateOfBirth: string
  birthCertificateNo: string
  motherName: string
  fatherName: string
  caregiverName: string
  contactNumber: string
  villageOrSettlement: string
  followUpAddress: string
  phcFacility: string
  lga: string
  state: string
}

export default function PatientPortalPage() {
  const router = useRouter()
  const [user, setUser] = useState<Patient | null>(null)
  const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>([])
  const [isLoadingRecords, setIsLoadingRecords] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [limit] = useState(10)

  useEffect(() => {
    const token = localStorage.getItem("token")
    const userData = localStorage.getItem("user")

    if (!token || !userData) {
      toast.error("Please login to access your records")
      router.push("/")
      return
    }

    const parsedUser = JSON.parse(userData)
    if (parsedUser.role !== "patient") {
      toast.error("Access denied. Patients only.")
      router.push("/")
      return
    }

    setUser(parsedUser)
    fetchMedicalRecords(1)
  }, [router])

  const fetchMedicalRecords = async (page: number) => {
    setIsLoadingRecords(true)
    try {
      const response = await api.get<PaginatedResponse<MedicalRecord>>(`/user/records?page=${page}&limit=${limit}`)
      setMedicalRecords(response.data.data)
      setCurrentPage(response.data.page)
      setTotalPages(response.data.totalPages)
    } catch (error) {
      console.error("[v0] Fetch medical records error:", error)
      toast.error("Failed to load medical records")
    } finally {
      setIsLoadingRecords(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    toast.success("Logged out successfully")
    router.push("/")
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-md border border-white/20 shadow-lg">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">Patient Portal</h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm font-medium">{user.email}</span>
            </div>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <Card className="bg-white/80 backdrop-blur-md border border-white/20 shadow-lg rounded-lg">
            <CardHeader>
              <CardTitle>Patient Information</CardTitle>
              <CardDescription>View-only access to your medical records</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Personal Information */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span className="font-medium">Name</span>
                  </div>
                  <p className="text-base">{user.name}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span className="font-medium">Date of Birth</span>
                  </div>
                  <p className="text-base">{new Date(user.dateOfBirth).toLocaleDateString()}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span className="font-medium">Birth Certificate No.</span>
                  </div>
                  <p className="text-base">{user.birthCertificateNo}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span className="font-medium">Contact Number</span>
                  </div>
                  <p className="text-base">{user.contactNumber}</p>
                </div>
              </div>

              {/* Family Information */}
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">Family Information</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground font-medium">Mother's Name</p>
                    <p className="text-base">{user.motherName}</p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground font-medium">Father's Name</p>
                    <p className="text-base">{user.fatherName}</p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground font-medium">Caregiver's Name</p>
                    <p className="text-base">{user.caregiverName}</p>
                  </div>
                </div>
              </div>

              {/* Location Information */}
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">Location Information</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span className="font-medium">Village/Settlement</span>
                    </div>
                    <p className="text-base">{user.villageOrSettlement}</p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground font-medium">Follow-up Address</p>
                    <p className="text-base">{user.followUpAddress}</p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground font-medium">PHC Facility</p>
                    <p className="text-base">{user.phcFacility}</p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground font-medium">LGA</p>
                    <p className="text-base">{user.lga}</p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground font-medium">State</p>
                    <p className="text-base">{user.state}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-md border border-white/20 shadow-lg rounded-lg">
            <CardHeader>
              <CardTitle>Medical Records</CardTitle>
              <CardDescription>Your consultation history and medical information</CardDescription>
            </CardHeader>
            <CardContent>
              {isLoadingRecords ? (
                <div className="text-center py-8">
                  <Loader2 className="h-12 w-12 mx-auto mb-4 animate-spin text-primary" />
                  <p className="text-muted-foreground">Loading medical records...</p>
                </div>
              ) : medicalRecords.length > 0 ? (
                <div className="space-y-4">
                  {medicalRecords.map((record) => (
                    <Card
                      key={record.id}
                      className="bg-white/70 backdrop-blur-sm border border-white/15 shadow-md rounded-md border-0"
                    >
                      <CardHeader>
                        <CardTitle className="text-base">
                          Visit Date: {new Date(record.visitDate).toLocaleDateString()}
                        </CardTitle>
                        <CardDescription>Created: {new Date(record.createdAt).toLocaleDateString()}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="grid gap-3 md:grid-cols-2">
                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Temperature</p>
                            <p className="text-sm font-medium">{record.temperature}°C</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Blood Pressure</p>
                            <p className="text-sm font-medium">{record.bloodPressure}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Pulse Rate</p>
                            <p className="text-sm font-medium">{record.pulseRate}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Weight</p>
                            <p className="text-sm font-medium">{record.weight} kg</p>
                          </div>
                        </div>

                        {(record.malaria || record.tuberculosis || record.hepatitisB || record.hepatitisC) && (
                          <div className="border-t pt-3">
                            <p className="text-sm text-muted-foreground mb-2">Disease Screening</p>
                            <div className="flex flex-wrap gap-2">
                              {record.malaria && (
                                <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">
                                  Malaria: Positive
                                </span>
                              )}
                              {record.tuberculosis && (
                                <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">TB: Positive</span>
                              )}
                              {record.hepatitisB && (
                                <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">
                                  Hepatitis B: Positive
                                </span>
                              )}
                              {record.hepatitisC && (
                                <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">
                                  Hepatitis C: Positive
                                </span>
                              )}
                            </div>
                          </div>
                        )}

                        <div className="border-t pt-3 space-y-2">
                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Doctor Notes</p>
                            <p className="text-sm">{record.doctorNotes}</p>
                          </div>

                          {record.prescriptions && (
                            <div className="space-y-1">
                              <p className="text-sm text-muted-foreground">Prescriptions</p>
                              <p className="text-sm">{record.prescriptions}</p>
                            </div>
                          )}

                          {record.labResults &&
                            typeof record.labResults === "object" &&
                            "description" in record.labResults &&
                            record.labResults.description && (
                              <div className="space-y-1">
                                <p className="text-sm text-muted-foreground">Lab Results</p>
                                <p className="text-sm">{record.labResults.description}</p>
                              </div>
                            )}

                          {record.amountBilled && (
                            <div className="space-y-1">
                              <p className="text-sm text-muted-foreground">Amount Billed</p>
                              <p className="text-sm font-medium">₦{record.amountBilled}</p>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}

                  {totalPages > 1 && (
                    <div className="flex items-center justify-center gap-2 pt-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => fetchMedicalRecords(currentPage - 1)}
                        disabled={currentPage === 1 || isLoadingRecords}
                      >
                        Previous
                      </Button>
                      <span className="text-sm text-muted-foreground">
                        Page {currentPage} of {totalPages}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => fetchMedicalRecords(currentPage + 1)}
                        disabled={currentPage === totalPages || isLoadingRecords}
                      >
                        Next
                      </Button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No medical records available yet</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
