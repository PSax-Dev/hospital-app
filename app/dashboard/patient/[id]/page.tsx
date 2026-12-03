"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Loader2, Calendar, Phone, MapPin, User } from "lucide-react"
import { toast } from "sonner"
import api from "@/lib/api"
import type { User as PatientUser } from "@/lib/types"

export default function PatientDetailPage() {
  const router = useRouter()
  const params = useParams()
  const [patient, setPatient] = useState<PatientUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (params.id) {
      fetchPatientDetails(params.id as string)
    }
  }, [params.id])

  const fetchPatientDetails = async (patientId: string) => {
    setIsLoading(true)
    try {
      const response = await api.get<PatientUser>(`/user/${patientId}`)
      setPatient(response.data)
    } catch (error) {
      console.error("[v0] Fetch patient details error:", error)
      toast.error("Failed to load patient details")
      router.push("/dashboard?tab=patients")
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 mx-auto mb-4 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading patient details...</p>
        </div>
      </div>
    )
  }

  if (!patient) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Patient not found</p>
          <Button onClick={() => router.push("/dashboard?tab=patients")} className="mt-4">
            Back to Patients
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" onClick={() => router.push("/dashboard?tab=patient-database")}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold">Patient Details</h1>
              <p className="text-muted-foreground">Complete patient information</p>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Personal Information
              </CardTitle>
              <CardDescription>Patient identification and basic details</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Name</p>
                  <p className="text-base font-medium">{patient.name}</p>
                </div>
                {patient.patientId && (
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Patient ID</p>
                    <p className="text-base font-medium">{patient.patientId}</p>
                  </div>
                )}
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Date of Birth</p>
                  <p className="text-base font-medium">{new Date(patient.dateOfBirth).toLocaleDateString()}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Birth Certificate No.</p>
                  <p className="text-base font-medium">{patient.birthCertificateNo}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="text-base font-medium">{patient.email}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Role</p>
                  <p className="text-base font-medium capitalize">{patient.role}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Family Information
              </CardTitle>
              <CardDescription>Parent and caregiver details</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Mother's Name</p>
                  <p className="text-base font-medium">{patient.motherName}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Father's Name</p>
                  <p className="text-base font-medium">{patient.fatherName}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Caregiver's Name</p>
                  <p className="text-base font-medium">{patient.caregiverName}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                Contact Information
              </CardTitle>
              <CardDescription>Phone and address details</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Contact Number</p>
                  <p className="text-base font-medium">{patient.contactNumber}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Follow-up Address</p>
                  <p className="text-base font-medium">{patient.followUpAddress}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Location Information
              </CardTitle>
              <CardDescription>Healthcare facility and geographic details</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Village/Settlement</p>
                  <p className="text-base font-medium">{patient.villageOrSettlement}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">PHC Facility</p>
                  <p className="text-base font-medium">{patient.phcFacility}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">LGA</p>
                  <p className="text-base font-medium">{patient.lga}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">State</p>
                  <p className="text-base font-medium">{patient.state}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Record Information
              </CardTitle>
              <CardDescription>Account creation and update timestamps</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Created At</p>
                  <p className="text-base font-medium">{new Date(patient.createdAt).toLocaleString()}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Last Updated</p>
                  <p className="text-base font-medium">{new Date(patient.updatedAt).toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
