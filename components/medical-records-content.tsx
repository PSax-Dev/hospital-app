"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Plus } from "lucide-react"

interface ConsultationRecord {
  id: string
  doctor: string
  specialty: string
  diagnosis: string
  visitDate: string
  type: "consultation"
}

interface PrescriptionRecord {
  id: string
  medication: string
  dosage: string
  prescribingDoctor: string
  dateIssued: string
  refillStatus: string
  refillStatusColor: "green" | "orange" | "red"
  type: "prescription"
}

interface LabResultRecord {
  id: string
  testName: string
  facility: string
  dateIssued: string
  status: string
  statusColor: "green" | "orange" | "red"
  type: "lab-result"
}

const consultationRecords: ConsultationRecord[] = [
  {
    id: "1",
    doctor: "Dr. Ubadineke Clement",
    specialty: "Ophtalmologist",
    diagnosis: "Diabetic Retinopathy",
    visitDate: "2025-09-20",
    type: "consultation",
  },
  {
    id: "2",
    doctor: "Dr. Ubadineke Clement",
    specialty: "Ophtalmologist",
    diagnosis: "Diabetic Retinopathy",
    visitDate: "2025-09-20",
    type: "consultation",
  },
  {
    id: "3",
    doctor: "Dr. Ubadineke Clement",
    specialty: "Ophtalmologist",
    diagnosis: "Diabetic Retinopathy",
    visitDate: "2025-09-20",
    type: "consultation",
  },
  {
    id: "4",
    doctor: "Dr. Ubadineke Clement",
    specialty: "Ophtalmologist",
    diagnosis: "Diabetic Retinopathy",
    visitDate: "2025-09-20",
    type: "consultation",
  },
  {
    id: "5",
    doctor: "Dr. Ubadineke Clement",
    specialty: "Ophtalmologist",
    diagnosis: "Diabetic Retinopathy",
    visitDate: "2025-09-20",
    type: "consultation",
  },
]

const prescriptionRecords: PrescriptionRecord[] = [
  {
    id: "6",
    medication: "Ranibizumab (Lucentis®)",
    dosage: "0.5 mg intravitreal injection, once monthly",
    prescribingDoctor: "Dr. Zics Harris",
    dateIssued: "2025-09-20",
    refillStatus: "Next dose due in 4 weeks",
    refillStatusColor: "green",
    type: "prescription",
  },
  {
    id: "7",
    medication: "Ranibizumab (Lucentis®)",
    dosage: "0.5 mg intravitreal injection, once monthly",
    prescribingDoctor: "Dr. Zics Harris",
    dateIssued: "2025-09-20",
    refillStatus: "Next dose due in 3 days",
    refillStatusColor: "orange",
    type: "prescription",
  },
  {
    id: "8",
    medication: "Ranibizumab (Lucentis®)",
    dosage: "0.5 mg intravitreal injection, once monthly",
    prescribingDoctor: "Dr. Zics Harris",
    dateIssued: "2025-09-20",
    refillStatus: "Next dose due in 4 weeks",
    refillStatusColor: "green",
    type: "prescription",
  },
  {
    id: "9",
    medication: "Ranibizumab (Lucentis®)",
    dosage: "0.5 mg intravitreal injection, once monthly",
    prescribingDoctor: "Dr. Zics Harris",
    dateIssued: "2025-09-20",
    refillStatus: "Next dose overdue by 2 days",
    refillStatusColor: "red",
    type: "prescription",
  },
]

const labResultRecords: LabResultRecord[] = [
  {
    id: "10",
    testName: "Complete Blood Count(CBC)",
    facility: "Mbaise Main Clinic",
    dateIssued: "2025-09-20",
    status: "Ready to view",
    statusColor: "green",
    type: "lab-result",
  },
  {
    id: "11",
    testName: "Complete Blood Count(CBC)",
    facility: "Mbaise Main Clinic",
    dateIssued: "2025-09-20",
    status: "Pending",
    statusColor: "orange",
    type: "lab-result",
  },
  {
    id: "12",
    testName: "Complete Blood Count(CBC)",
    facility: "Mbaise Main Clinic",
    dateIssued: "2025-09-20",
    status: "Ready to view",
    statusColor: "green",
    type: "lab-result",
  },
  {
    id: "13",
    testName: "Complete Blood Count(CBC)",
    facility: "Mbaise Main Clinic",
    dateIssued: "2025-09-20",
    status: "Ready to view",
    statusColor: "green",
    type: "lab-result",
  },
]

function ConsultationCard({ record }: { record: ConsultationRecord }) {
  return (
    <Card>
      <CardContent className="p-4 lg:p-6">
        <div className="space-y-3 lg:space-y-4">
          <div>
            <p className="text-xs lg:text-sm text-muted-foreground">
              {record.doctor}, {record.specialty}
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-1 text-sm lg:text-base">Diagnosis: {record.diagnosis}</h3>
          </div>

          <div>
            <p className="text-xs lg:text-sm text-muted-foreground">Visit Date: {record.visitDate}</p>
          </div>

          <Button
            variant="outline"
            className="w-full mt-3 lg:mt-4 text-primary border-primary/20 hover:bg-primary/5 bg-primary/5 text-sm"
          >
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function PrescriptionCard({ record }: { record: PrescriptionRecord }) {
  const getRefillStatusColor = (color: string) => {
    switch (color) {
      case "green":
        return "text-green-600"
      case "orange":
        return "text-orange-600"
      case "red":
        return "text-red-600"
      default:
        return "text-muted-foreground"
    }
  }

  return (
    <Card>
      <CardContent className="p-4 lg:p-6">
        <div className="space-y-3 lg:space-y-4">
          <div>
            <h3 className="font-semibold text-foreground mb-1 text-sm lg:text-base leading-tight">
              {record.medication}
            </h3>
            <p className="text-xs lg:text-sm text-muted-foreground leading-relaxed">{record.dosage}</p>
          </div>

          <div>
            <p className="text-xs lg:text-sm font-medium text-foreground">Prescribing Doctor</p>
            <p className="text-xs lg:text-sm text-muted-foreground">{record.prescribingDoctor}</p>
          </div>

          <div>
            <p className="text-xs lg:text-sm font-medium text-foreground">Date Issued</p>
            <p className="text-xs lg:text-sm text-muted-foreground">{record.dateIssued}</p>
          </div>

          <div>
            <p className="text-xs lg:text-sm font-medium text-foreground">Refill Status</p>
            <p className={`text-xs lg:text-sm ${getRefillStatusColor(record.refillStatusColor)}`}>
              {record.refillStatus}
            </p>
          </div>

          <Button
            variant="outline"
            className="w-full mt-3 lg:mt-4 text-primary border-primary/20 hover:bg-primary/5 bg-primary/5 text-sm"
          >
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function LabResultCard({ record }: { record: LabResultRecord }) {
  const getStatusBadgeVariant = (color: string) => {
    switch (color) {
      case "green":
        return "bg-green-100 text-green-800 hover:bg-green-100"
      case "orange":
        return "bg-orange-100 text-orange-800 hover:bg-orange-100"
      case "red":
        return "bg-red-100 text-red-800 hover:bg-red-100"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-100"
    }
  }

  return (
    <Card>
      <CardContent className="p-4 lg:p-6">
        <div className="space-y-3 lg:space-y-4">
          <div>
            <h3 className="font-semibold text-foreground mb-1 text-sm lg:text-base">{record.testName}</h3>
            <p className="text-xs lg:text-sm text-muted-foreground">Facility: {record.facility}</p>
          </div>

          <div>
            <Badge variant="secondary" className={`${getStatusBadgeVariant(record.statusColor)} border-0 text-xs`}>
              {record.status}
            </Badge>
          </div>

          <div>
            <p className="text-xs lg:text-sm font-medium text-foreground">Date Issued</p>
            <p className="text-xs lg:text-sm text-muted-foreground">Date: {record.dateIssued}</p>
          </div>

          <Button
            variant="outline"
            className="w-full mt-3 lg:mt-4 text-primary border-primary/20 hover:bg-primary/5 bg-primary/5 text-sm"
          >
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export function MedicalRecordsContent() {
  const [activeTab, setActiveTab] = useState("consultations")

  return (
    <div className="p-4 lg:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 lg:mb-8">
        <h1 className="text-xl lg:text-2xl font-semibold text-foreground">My Medical Records</h1>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground self-start sm:self-auto">
          <Plus className="h-4 w-4 mr-2" />
          <span className="hidden sm:inline">Book an Appointment</span>
          <span className="sm:hidden">Book</span>
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-6 lg:mb-8 bg-transparent h-auto p-0 gap-4 lg:gap-8">
          <TabsTrigger
            value="consultations"
            className="bg-transparent border-none shadow-none rounded-none pb-2 lg:pb-3 px-0 data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-b-[#2F80ED] data-[state=active]:text-[#2F80ED] text-muted-foreground font-medium hover:text-[#2F80ED] transition-colors text-sm lg:text-base"
          >
            Consultations
          </TabsTrigger>
          <TabsTrigger
            value="prescriptions"
            className="bg-transparent border-none shadow-none rounded-none pb-2 lg:pb-3 px-0 data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-b-[#2F80ED] data-[state=active]:text-[#2F80ED] text-muted-foreground font-medium hover:text-[#2F80ED] transition-colors text-sm lg:text-base"
          >
            Prescriptions
          </TabsTrigger>
          <TabsTrigger
            value="lab-results"
            className="bg-transparent border-none shadow-none rounded-none pb-2 lg:pb-3 px-0 data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-b-[#2F80ED] data-[state=active]:text-[#2F80ED] text-muted-foreground font-medium hover:text-[#2F80ED] transition-colors text-sm lg:text-base"
          >
            Lab Results
          </TabsTrigger>
        </TabsList>

        <TabsContent value="consultations" className="space-y-4 lg:space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
            {consultationRecords.map((record) => (
              <ConsultationCard key={record.id} record={record} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="prescriptions" className="space-y-4 lg:space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
            {prescriptionRecords.map((record) => (
              <PrescriptionCard key={record.id} record={record} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="lab-results" className="space-y-4 lg:space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
            {labResultRecords.map((record) => (
              <LabResultCard key={record.id} record={record} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
