"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { toast } from "sonner"
import api from "@/lib/api"
import type {
  MedicalRecord,
  CreateMedicalRecordDto,
  UpdateMedicalRecordDto,
  User,
  PaginatedResponse,
} from "@/lib/types"
import { Loader2, Plus, FileText, Pencil, Search, AlertCircle } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function MedicalRecords() {
  const [records, setRecords] = useState<MedicalRecord[]>([])
  const [patients, setPatients] = useState<User[]>([])
  const [hasSearched, setHasSearched] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null)
  const [recordsPage, setRecordsPage] = useState(1)
  const [recordsTotalPages, setRecordsTotalPages] = useState(1)
  const [recordsLimit] = useState(30)
  const [patientsPage, setPatientsPage] = useState(1)
  const [patientsTotalPages, setPatientsTotalPages] = useState(1)
  const [patientsLimit] = useState(30)
  const [searchPatientId, setSearchPatientId] = useState("")
  const [patientSearchQuery, setPatientSearchQuery] = useState("")
  const [formData, setFormData] = useState<CreateMedicalRecordDto>({
    patientId: "",
    temperature: "",
    bloodPressure: "",
    pulseRate: "",
    weight: "",
    malaria: false,
    tuberculosis: false,
    hepatitisB: false,
    hepatitisC: false,
    doctorNotes: "",
    labResults: {
      description: "",
    },
    amountBilled: undefined,
    prescriptions: "",
  })
  const [editFormData, setEditFormData] = useState<UpdateMedicalRecordDto>({
    temperature: "",
    bloodPressure: "",
    pulseRate: "",
    weight: "",
    malaria: false,
    tuberculosis: false,
    hepatitisB: false,
    hepatitisC: false,
    doctorNotes: "",
    labResults: {
      description: "",
    },
    amountBilled: undefined,
    prescriptions: "",
  })

  useEffect(() => {
    fetchPatients()
  }, [])

  const fetchPatients = async (page = 1) => {
    try {
      const response = await api.get<PaginatedResponse<User>>(`/user?page=${page}&limit=${patientsLimit}`)
      const patientUsers = response.data.data.filter((user) => user.role === "patient")
      setPatients(patientUsers)
      setPatientsPage(response.data.page)
      setPatientsTotalPages(response.data.totalPages)
    } catch (error) {
      console.error("[v0] Fetch patients error:", error)
    }
  }

  const fetchMedicalRecords = async (page = 1) => {
    if (!searchPatientId.trim()) {
      toast.error("Please enter a Patient ID to search")
      return
    }

    setIsLoading(true)
    setHasSearched(true)
    try {
      const url = `/medical-record/patient?patientId=${searchPatientId}&page=${page}&limit=${recordsLimit}`
      const response = await api.get<PaginatedResponse<MedicalRecord>>(url)
      setRecords(response.data.data)
      setRecordsPage(response.data.page)
      setRecordsTotalPages(response.data.totalPages)
      toast.success(`Loaded ${response.data.data.length} medical record(s)`)
    } catch (error) {
      console.error("[v0] Fetch medical records error:", error)
      toast.error("Failed to load medical records.")
      setRecords([])
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    if (type === "checkbox") {
      setFormData({ ...formData, [name]: (e.target as HTMLInputElement).checked })
    } else if (name === "labResultsDescription") {
      setFormData({ ...formData, labResults: { description: value } })
    } else if (name === "amountBilled") {
      setFormData({ ...formData, [name]: value ? Number.parseFloat(value) : undefined })
    } else {
      setFormData({ ...formData, [name]: value })
    }
  }

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    if (type === "checkbox") {
      setEditFormData({ ...editFormData, [name]: (e.target as HTMLInputElement).checked })
    } else if (name === "labResultsDescription") {
      setEditFormData({ ...editFormData, labResults: { description: value } })
    } else if (name === "amountBilled") {
      setEditFormData({ ...editFormData, [name]: value ? Number.parseFloat(value) : undefined })
    } else {
      setEditFormData({ ...editFormData, [name]: value })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await api.post<MedicalRecord>("/medical-record", formData)
      toast.success("Medical record created successfully!")
      setRecords([response.data, ...records])
      setIsDialogOpen(false)
      setFormData({
        patientId: "",
        temperature: "",
        bloodPressure: "",
        pulseRate: "",
        weight: "",
        malaria: false,
        tuberculosis: false,
        hepatitisB: false,
        hepatitisC: false,
        doctorNotes: "",
        labResults: {
          description: "",
        },
        amountBilled: undefined,
        prescriptions: "",
      })
      setPatientSearchQuery("")
    } catch (error: any) {
      console.error("[v0] Create medical record error:", error)
      toast.error(error.response?.data?.message || "Failed to create medical record.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEditClick = (record: MedicalRecord) => {
    setSelectedRecord(record)
    setEditFormData({
      temperature: record.temperature,
      bloodPressure: record.bloodPressure,
      pulseRate: record.pulseRate,
      weight: record.weight,
      malaria: record.malaria || false,
      tuberculosis: record.tuberculosis || false,
      hepatitisB: record.hepatitisB || false,
      hepatitisC: record.hepatitisC || false,
      doctorNotes: record.doctorNotes,
      labResults: {
        description: record.labResults.description,
      },
      amountBilled: record.amountBilled,
      prescriptions: record.prescriptions,
    })
    setIsEditDialogOpen(true)
  }

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedRecord) return

    setIsSubmitting(true)

    try {
      const response = await api.patch<MedicalRecord>(`/medical-record/${selectedRecord.id}`, editFormData)
      toast.success("Medical record updated successfully!")
      setRecords(records.map((record) => (record.id === selectedRecord.id ? response.data : record)))
      setIsEditDialogOpen(false)
      setSelectedRecord(null)
    } catch (error: any) {
      console.error("[v0] Update medical record error:", error)
      toast.error(error.response?.data?.message || "Failed to update medical record.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleSearch = () => {
    setRecordsPage(1)
    fetchMedicalRecords(1)
  }

  const handleClearSearch = () => {
    setSearchPatientId("")
    setRecordsPage(1)
    setRecords([])
    setHasSearched(false)
  }

  const filteredPatients = patients.filter((patient) => {
    const searchLower = patientSearchQuery.toLowerCase()
    return (
      patient.name.toLowerCase().includes(searchLower) ||
      patient.patientId?.toLowerCase().includes(searchLower) ||
      patient.birthCertificateNo.toLowerCase().includes(searchLower)
    )
  })

  const getConfidenceColor = (confidence: string) => {
    switch (confidence?.toLowerCase()) {
      case "high":
        return "text-red-600"
      case "medium":
        return "text-amber-600"
      case "low":
        return "text-yellow-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Medical Records</h2>
          <p className="text-white">View and manage patient medical records</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Record
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create Medical Record</DialogTitle>
              <DialogDescription>Enter patient medical information for this visit</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="patientSearch">Search Patient</Label>
                <Input
                  id="patientSearch"
                  placeholder="Search by name, patient ID, or birth certificate number"
                  value={patientSearchQuery}
                  onChange={(e) => setPatientSearchQuery(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="patientId">Patient *</Label>
                <select
                  id="patientId"
                  name="patientId"
                  value={formData.patientId}
                  onChange={handleChange}
                  required
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">Select a patient</option>
                  {filteredPatients.map((patient) => (
                    <option key={patient.id} value={patient.patientId || patient.id}>
                      {patient.name} - {patient.patientId || patient.birthCertificateNo}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="temperature">Temperature (°C) *</Label>
                  <Input
                    id="temperature"
                    name="temperature"
                    value={formData.temperature}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bloodPressure">Blood Pressure *</Label>
                  <Input
                    id="bloodPressure"
                    name="bloodPressure"
                    placeholder="e.g., 120/80"
                    value={formData.bloodPressure}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pulseRate">Pulse Rate *</Label>
                  <Input id="pulseRate" name="pulseRate" value={formData.pulseRate} onChange={handleChange} required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (kg) *</Label>
                  <Input id="weight" name="weight" value={formData.weight} onChange={handleChange} required />
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-sm">Disease Screening</h4>
                <div className="grid gap-3 md:grid-cols-2">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="malaria"
                      name="malaria"
                      checked={formData.malaria || false}
                      onChange={handleChange}
                      className="h-4 w-4 rounded border-gray-300"
                    />
                    <Label htmlFor="malaria" className="font-normal cursor-pointer">
                      Malaria
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="tuberculosis"
                      name="tuberculosis"
                      checked={formData.tuberculosis || false}
                      onChange={handleChange}
                      className="h-4 w-4 rounded border-gray-300"
                    />
                    <Label htmlFor="tuberculosis" className="font-normal cursor-pointer">
                      Tuberculosis
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="hepatitisB"
                      name="hepatitisB"
                      checked={formData.hepatitisB || false}
                      onChange={handleChange}
                      className="h-4 w-4 rounded border-gray-300"
                    />
                    <Label htmlFor="hepatitisB" className="font-normal cursor-pointer">
                      Hepatitis B
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="hepatitisC"
                      name="hepatitisC"
                      checked={formData.hepatitisC || false}
                      onChange={handleChange}
                      className="h-4 w-4 rounded border-gray-300"
                    />
                    <Label htmlFor="hepatitisC" className="font-normal cursor-pointer">
                      Hepatitis C
                    </Label>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="doctorNotes">Doctor Notes *</Label>
                <Textarea
                  id="doctorNotes"
                  name="doctorNotes"
                  value={formData.doctorNotes}
                  onChange={handleChange}
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="labResultsDescription">Lab Results Description</Label>
                <Textarea
                  id="labResultsDescription"
                  name="labResultsDescription"
                  value={formData.labResults.description}
                  onChange={handleChange}
                  rows={3}
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="amountBilled">Amount Billed</Label>
                  <Input
                    id="amountBilled"
                    name="amountBilled"
                    type="number"
                    step="0.01"
                    value={formData.amountBilled || ""}
                    onChange={handleChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="prescriptions">Prescriptions</Label>
                  <Input
                    id="prescriptions"
                    name="prescriptions"
                    value={formData.prescriptions || ""}
                    onChange={handleChange}
                    placeholder="e.g., Paracetamol 500mg, twice daily"
                  />
                </div>
              </div>

              <div className="flex gap-2 justify-end">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    "Create Record"
                  )}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Search Medical Records</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <div className="flex-1">
              <Input
                placeholder="Search by Patient ID (e.g., PAT-0008)"
                value={searchPatientId}
                onChange={(e) => setSearchPatientId(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSearch()}
              />
            </div>
            <Button onClick={handleSearch} variant="default">
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
            {searchPatientId && (
              <Button onClick={handleClearSearch} variant="outline">
                Clear
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Update Medical Record</DialogTitle>
            <DialogDescription>
              Update medical information for {selectedRecord?.user?.name || "patient"}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleUpdate} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="edit-temperature">Temperature (°C)</Label>
                <Input
                  id="edit-temperature"
                  name="temperature"
                  value={editFormData.temperature}
                  onChange={handleEditChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-bloodPressure">Blood Pressure</Label>
                <Input
                  id="edit-bloodPressure"
                  name="bloodPressure"
                  placeholder="e.g., 120/80"
                  value={editFormData.bloodPressure}
                  onChange={handleEditChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-pulseRate">Pulse Rate</Label>
                <Input
                  id="edit-pulseRate"
                  name="pulseRate"
                  value={editFormData.pulseRate}
                  onChange={handleEditChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-weight">Weight (kg)</Label>
                <Input id="edit-weight" name="weight" value={editFormData.weight} onChange={handleEditChange} />
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-sm">Disease Screening</h4>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="edit-malaria"
                    name="malaria"
                    checked={editFormData.malaria || false}
                    onChange={handleEditChange}
                    className="h-4 w-4 rounded border-gray-300"
                  />
                  <Label htmlFor="edit-malaria" className="font-normal cursor-pointer">
                    Malaria
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="edit-tuberculosis"
                    name="tuberculosis"
                    checked={editFormData.tuberculosis || false}
                    onChange={handleEditChange}
                    className="h-4 w-4 rounded border-gray-300"
                  />
                  <Label htmlFor="edit-tuberculosis" className="font-normal cursor-pointer">
                    Tuberculosis
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="edit-hepatitisB"
                    name="hepatitisB"
                    checked={editFormData.hepatitisB || false}
                    onChange={handleEditChange}
                    className="h-4 w-4 rounded border-gray-300"
                  />
                  <Label htmlFor="edit-hepatitisB" className="font-normal cursor-pointer">
                    Hepatitis B
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="edit-hepatitisC"
                    name="hepatitisC"
                    checked={editFormData.hepatitisC || false}
                    onChange={handleEditChange}
                    className="h-4 w-4 rounded border-gray-300"
                  />
                  <Label htmlFor="edit-hepatitisC" className="font-normal cursor-pointer">
                    Hepatitis C
                  </Label>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-doctorNotes">Doctor Notes</Label>
              <Textarea
                id="edit-doctorNotes"
                name="doctorNotes"
                value={editFormData.doctorNotes}
                onChange={handleEditChange}
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-labResultsDescription">Lab Results Description</Label>
              <Textarea
                id="edit-labResultsDescription"
                name="labResultsDescription"
                value={editFormData.labResults?.description || ""}
                onChange={handleEditChange}
                rows={3}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="edit-amountBilled">Amount Billed</Label>
                <Input
                  id="edit-amountBilled"
                  name="amountBilled"
                  type="number"
                  step="0.01"
                  value={editFormData.amountBilled || ""}
                  onChange={handleEditChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-prescriptions">Prescriptions</Label>
                <Input
                  id="edit-prescriptions"
                  name="prescriptions"
                  value={editFormData.prescriptions || ""}
                  onChange={handleEditChange}
                  placeholder="e.g., Paracetamol 500mg, twice daily"
                />
              </div>
            </div>

            <div className="flex gap-2 justify-end">
              <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Updating...
                  </>
                ) : (
                  "Update Record"
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {isLoading ? (
        <Card>
          <CardContent className="py-12">
            <div className="text-center">
              <Loader2 className="h-12 w-12 mx-auto mb-4 animate-spin text-primary" />
              <p className="text-muted-foreground">Loading medical records...</p>
            </div>
          </CardContent>
        </Card>
      ) : !hasSearched ? (
        <Card>
          <CardContent className="py-12">
            <div className="text-center text-muted-foreground">
              <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Enter a Patient ID above to search for medical records</p>
            </div>
          </CardContent>
        </Card>
      ) : records.length > 0 ? (
        <div>
          <div className="grid gap-4">
            {records.map((record) => (
              <Card key={record.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">
                        {record.user?.name || `Patient ID: ${record.id?.slice(0, 8)}`}
                      </CardTitle>
                      <CardDescription>
                        Visit Date: {new Date(record.visitDate).toLocaleDateString()} | Created:{" "}
                        {new Date(record.createdAt).toLocaleDateString()}
                      </CardDescription>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => handleEditClick(record)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Temperature</p>
                      <p className="text-sm font-medium">{record.temperature}</p>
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
                      <p className="text-sm font-medium">{record.weight}</p>
                    </div>
                  </div>
                  <div className="mt-4 grid gap-2 md:grid-cols-4">
                    {record.malaria && (
                      <div className="text-sm">
                        <span className="font-medium text-red-600">Malaria: Positive</span>
                      </div>
                    )}
                    {record.tuberculosis && (
                      <div className="text-sm">
                        <span className="font-medium text-red-600">TB: Positive</span>
                      </div>
                    )}
                    {record.hepatitisB && (
                      <div className="text-sm">
                        <span className="font-medium text-red-600">Hepatitis B: Positive</span>
                      </div>
                    )}
                    {record.hepatitisC && (
                      <div className="text-sm">
                        <span className="font-medium text-red-600">Hepatitis C: Positive</span>
                      </div>
                    )}
                  </div>
                  <div className="mt-4 space-y-3">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Doctor Notes</p>
                      <p className="text-sm">{record.doctorNotes}</p>
                    </div>
                    {record.labResults.description && (
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Lab Results</p>
                        <p className="text-sm">{record.labResults.description}</p>
                      </div>
                    )}
                    {record.prescriptions && (
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Prescriptions</p>
                        <p className="text-sm">{record.prescriptions}</p>
                      </div>
                    )}
                    {record.amountBilled && (
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Amount Billed</p>
                        <p className="text-sm font-medium">₦{record.amountBilled}</p>
                      </div>
                    )}
                  </div>

                  {record.aiDiagnosis && (
                    <div className="mt-6 pt-6 border-t">
                      <div className="flex items-center gap-2 mb-4">
                        <AlertCircle className="h-5 w-5 text-blue-600" />
                        <h4 className="font-semibold text-sm text-blue-600">AI Diagnosis Analysis</h4>
                      </div>

                      {/* AI Diagnosis Summary */}
                      {record.aiDiagnosis.summary && (
                        <div className="bg-blue-50 rounded-md p-3 mb-4">
                          <p className="text-sm text-blue-900">{record.aiDiagnosis.summary}</p>
                        </div>
                      )}

                      {/* Symptoms */}
                      {record.aiDiagnosis.symptoms && record.aiDiagnosis.symptoms.length > 0 && (
                        <div className="mb-4">
                          <p className="text-sm font-medium mb-2">Symptoms Detected:</p>
                          <div className="flex flex-wrap gap-2">
                            {record.aiDiagnosis.symptoms.map((symptom, idx) => (
                              <span key={idx} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                                {symptom}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Recommended Tests */}
                      {record.aiDiagnosis.recommendedTests && record.aiDiagnosis.recommendedTests.length > 0 && (
                        <div className="mb-4">
                          <p className="text-sm font-medium mb-2">Recommended Tests:</p>
                          <ul className="space-y-1">
                            {record.aiDiagnosis.recommendedTests.map((test, idx) => (
                              <li key={idx} className="text-sm text-gray-700 flex items-start">
                                <span className="mr-2">•</span>
                                <span>{test}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Possible Diagnoses */}
                      {record.aiDiagnosis.possibleDiagnoses && record.aiDiagnosis.possibleDiagnoses.length > 0 && (
                        <div>
                          <p className="text-sm font-medium mb-2">Possible Diagnoses:</p>
                          <div className="space-y-2">
                            {record.aiDiagnosis.possibleDiagnoses.map((diagnosis, idx) => (
                              <div key={idx} className="bg-gray-50 rounded-md p-3 text-sm">
                                <div className="flex items-start justify-between mb-1">
                                  <p className="font-medium text-gray-900">{diagnosis.condition}</p>
                                  <span
                                    className={`text-xs font-semibold px-2 py-1 rounded capitalize ${getConfidenceColor(
                                      diagnosis.confidence,
                                    )}`}
                                  >
                                    {diagnosis.confidence}
                                  </span>
                                </div>
                                <p className="text-gray-700">{diagnosis.reasoning}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
          {recordsTotalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-6">
              <Button
                variant="outline"
                onClick={() => fetchMedicalRecords(recordsPage - 1)}
                disabled={recordsPage === 1 || isLoading}
              >
                Previous
              </Button>
              <span className="text-sm text-muted-foreground">
                Page {recordsPage} of {recordsTotalPages}
              </span>
              <Button
                variant="outline"
                onClick={() => fetchMedicalRecords(recordsPage + 1)}
                disabled={recordsPage === recordsTotalPages || isLoading}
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
              <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No medical records found for this patient.</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
