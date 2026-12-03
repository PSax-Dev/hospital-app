"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"
import api from "@/lib/api"
import type { RegisterPatientResponse } from "@/lib/types"
import { Loader2 } from "lucide-react"

export default function RegisterPatient() {
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    dateOfBirth: "",
    birthCertificateNo: "",
    gender: "",
    motherName: "",
    fatherName: "",
    caregiverName: "",
    contactNumber: "",
    villageOrSettlement: "",
    followUpAddress: "",
    phcFacility: "",
    lga: "",
    state: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await api.post<RegisterPatientResponse>("/user/register", {
        ...formData,
      })

      toast.success(
        `Patient registered successfully! Generated password: ${response.data.generatedPassword}. Please save this password.`,
        { duration: 10000 },
      )

      // Reset form
      setFormData({
        email: "",
        name: "",
        dateOfBirth: "",
        birthCertificateNo: "",
        gender: "",
        motherName: "",
        fatherName: "",
        caregiverName: "",
        contactNumber: "",
        villageOrSettlement: "",
        followUpAddress: "",
        phcFacility: "",
        lga: "",
        state: "",
      })
    } catch (error: any) {
      console.error("[v0] Patient registration error:", error)
      toast.error(error.response?.data?.message || "Failed to register patient. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Register New Patient</CardTitle>
        <CardDescription>Enter patient details to create a new record and assign a unique ID</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Account Information</h3>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required />
            </div>
          </div>

          {/* Child Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Child Information</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Name *</Label>
                <Input id="name" name="name" value={formData.name} onChange={handleChange} required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                <Input
                  id="dateOfBirth"
                  name="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="birthCertificateNo">Birth Certificate No. *</Label>
                <Input
                  id="birthCertificateNo"
                  name="birthCertificateNo"
                  value={formData.birthCertificateNo}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="gender">Gender *</Label>
                <Select
                  value={formData.gender}
                  onValueChange={(value) => setFormData({ ...formData, gender: value })}
                  required
                >
                  <SelectTrigger id="gender" className="w-full">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Family Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Family Information</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="motherName">Mother's Name *</Label>
                <Input id="motherName" name="motherName" value={formData.motherName} onChange={handleChange} required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fatherName">Father's Name *</Label>
                <Input id="fatherName" name="fatherName" value={formData.fatherName} onChange={handleChange} required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="caregiverName">Caregiver's Name *</Label>
                <Input
                  id="caregiverName"
                  name="caregiverName"
                  value={formData.caregiverName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contactNumber">Contact Number *</Label>
                <Input
                  id="contactNumber"
                  name="contactNumber"
                  type="tel"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          {/* Location Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Location Information</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="villageOrSettlement">Village/Settlement *</Label>
                <Input
                  id="villageOrSettlement"
                  name="villageOrSettlement"
                  value={formData.villageOrSettlement}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="followUpAddress">Follow-up Address *</Label>
                <Input
                  id="followUpAddress"
                  name="followUpAddress"
                  value={formData.followUpAddress}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phcFacility">PHC Facility *</Label>
                <Input
                  id="phcFacility"
                  name="phcFacility"
                  value={formData.phcFacility}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="lga">LGA *</Label>
                <Input id="lga" name="lga" value={formData.lga} onChange={handleChange} required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="state">State *</Label>
                <Input id="state" name="state" value={formData.state} onChange={handleChange} required />
              </div>
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Registering...
              </>
            ) : (
              "Register Patient"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
