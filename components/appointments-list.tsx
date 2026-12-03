"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { MoreHorizontal, Plus, X, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react"

interface Appointment {
  id: string
  doctor: {
    name: string
    avatar: string
    initials: string
  }
  specialty: string
  type: string
  date: string
  time: string
  status: "Pending" | "Approved" | "Cancelled"
  location: string
  bookingRef: string
  doctorsNote: string
}

const appointments: Appointment[] = [
  {
    id: "1",
    doctor: { name: "Dr. Ubadineke Clement", avatar: "/professional-person.png", initials: "UC" },
    specialty: "Ophthalmologist",
    type: "Annual Check-up",
    date: "Aug 5, 2025",
    time: "10:30 AM",
    status: "Pending",
    location: "Mbaise Health Center",
    bookingRef: "H7K3M5J9",
    doctorsNote: "Nil",
  },
  {
    id: "2",
    doctor: { name: "Dr. Ubadineke Clement", avatar: "/professional-person.png", initials: "UC" },
    specialty: "Ophthalmologist",
    type: "Annual Check-up",
    date: "Aug 5, 2025",
    time: "10:30 AM",
    status: "Approved",
    location: "Mbaise Health Center",
    bookingRef: "H7K3M5J9",
    doctorsNote: "Nil",
  },
  {
    id: "3",
    doctor: { name: "Dr. Ubadineke Clement", avatar: "/professional-person.png", initials: "UC" },
    specialty: "Dentist",
    type: "Annual Check-up",
    date: "Aug 5, 2025",
    time: "10:30 AM",
    status: "Cancelled",
    location: "Mbaise Health Center",
    bookingRef: "H7K3M5J9",
    doctorsNote: "Nil",
  },
  {
    id: "4",
    doctor: { name: "Dr. Ubadineke Clement", avatar: "/professional-person.png", initials: "UC" },
    specialty: "Ophthalmologist",
    type: "Annual Check-up",
    date: "Aug 5, 2025",
    time: "10:30 AM",
    status: "Approved",
    location: "Mbaise Health Center",
    bookingRef: "H7K3M5J9",
    doctorsNote: "Nil",
  },
  {
    id: "5",
    doctor: { name: "Dr. Ubadineke Clement", avatar: "/professional-person.png", initials: "UC" },
    specialty: "Gynecologist",
    type: "Annual Check-up",
    date: "Aug 5, 2025",
    time: "10:30 AM",
    status: "Approved",
    location: "Mbaise Health Center",
    bookingRef: "H7K3M5J9",
    doctorsNote: "Nil",
  },
  {
    id: "6",
    doctor: { name: "Dr. Clement Ubadineke", avatar: "/professional-person.png", initials: "CU" },
    specialty: "Optometrist",
    type: "Annual Check-up",
    date: "Aug 5, 2025",
    time: "10:30 AM",
    status: "Approved",
    location: "Mbaise Health Center",
    bookingRef: "H7K3M5J9",
    doctorsNote: "Nil",
  },
  {
    id: "7",
    doctor: { name: "Dr. Ubadineke Clement", avatar: "/professional-person.png", initials: "UC" },
    specialty: "Ophthalmologist",
    type: "Annual Check-up",
    date: "Aug 5, 2025",
    time: "10:30 AM",
    status: "Approved",
    location: "Mbaise Health Center",
    bookingRef: "H7K3M5J9",
    doctorsNote: "Nil",
  },
  {
    id: "8",
    doctor: { name: "Dr. Ubadineke Clement", avatar: "/professional-person.png", initials: "UC" },
    specialty: "Ophthalmologist",
    type: "Annual Check-up",
    date: "Aug 5, 2025",
    time: "10:30 AM",
    status: "Approved",
    location: "Mbaise Health Center",
    bookingRef: "H7K3M5J9",
    doctorsNote: "Nil",
  },
]

export function AppointmentsList() {
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const totalPages = 2

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending":
        return "bg-orange-100 text-orange-800 hover:bg-orange-100"
      case "Approved":
        return "bg-green-100 text-green-800 hover:bg-green-100"
      case "Cancelled":
        return "bg-red-100 text-red-800 hover:bg-red-100"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-100"
    }
  }

  return (
    <div className="p-4 lg:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 lg:mb-8">
        <h1 className="text-xl lg:text-2xl font-semibold text-foreground">My Appointments</h1>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground self-start sm:self-auto">
          <Plus className="h-4 w-4 mr-2" />
          <span className="hidden sm:inline">Book an Appointment</span>
          <span className="sm:hidden">Book</span>
        </Button>
      </div>

      {/* Appointment List */}
      <div className="bg-white/80 backdrop-blur-md border border-white/20 shadow-lg rounded-lg">
        <div className="p-4 lg:p-6 border-b border-white/20">
          <h2 className="text-base lg:text-lg font-medium text-primary">Appointment List</h2>
        </div>

        <div className="hidden lg:block">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left p-4 font-medium text-muted-foreground">DOCTOR</th>
                <th className="text-left p-4 font-medium text-muted-foreground">SPECIALTY</th>
                <th className="text-left p-4 font-medium text-muted-foreground">TYPE</th>
                <th className="text-left p-4 font-medium text-muted-foreground">DATE</th>
                <th className="text-left p-4 font-medium text-muted-foreground">STATUS</th>
                <th className="text-left p-4 font-medium text-muted-foreground">ACTION</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appointment, index) => (
                <tr key={appointment.id} className="border-b border-border hover:bg-muted/30">
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage
                          src={appointment.doctor.avatar || "/placeholder.svg"}
                          alt={appointment.doctor.name}
                        />
                        <AvatarFallback className="text-xs">{appointment.doctor.initials}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium text-foreground">{appointment.doctor.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-muted-foreground">{appointment.specialty}</td>
                  <td className="p-4 text-muted-foreground">{appointment.type}</td>
                  <td className="p-4 text-muted-foreground">
                    {appointment.date} - {appointment.time}
                  </td>
                  <td className="p-4">
                    <Badge className={getStatusColor(appointment.status)}>{appointment.status}</Badge>
                  </td>
                  <td className="p-4">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setSelectedAppointment(appointment)}>View</DropdownMenuItem>
                        <DropdownMenuItem>Cancel</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="lg:hidden">
          <div className="divide-y divide-border">
            {appointments.map((appointment) => (
              <div key={appointment.id} className="p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3 min-w-0 flex-1">
                    <Avatar className="h-10 w-10 flex-shrink-0">
                      <AvatarImage
                        src={appointment.doctor.avatar || "/placeholder.svg"}
                        alt={appointment.doctor.name}
                      />
                      <AvatarFallback className="text-xs">{appointment.doctor.initials}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-foreground truncate">{appointment.doctor.name}</p>
                      <p className="text-sm text-muted-foreground">{appointment.specialty}</p>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 flex-shrink-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => setSelectedAppointment(appointment)}>View</DropdownMenuItem>
                      <DropdownMenuItem>Cancel</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-muted-foreground">Type: </span>
                    <span>{appointment.type}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Date: </span>
                    <span>{appointment.date}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Time: </span>
                    <span>{appointment.time}</span>
                  </div>
                  <div>
                    <Badge className={getStatusColor(appointment.status)} size="sm">
                      {appointment.status}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 border-t border-border">
          <span className="text-sm text-muted-foreground">
            Page {currentPage} of {totalPages}
          </span>
          <div className="flex items-center space-x-2 self-start sm:self-auto">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className="h-8 w-8 p-0"
            >
              <ChevronsLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="h-8 w-8 p-0"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="h-8 w-8 p-0"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
              className="h-8 w-8 p-0"
            >
              <ChevronsRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <Dialog open={!!selectedAppointment} onOpenChange={() => setSelectedAppointment(null)}>
        <DialogContent className="max-w-md mx-4 p-0">
          <DialogHeader className="p-4 lg:p-6 pb-4">
            <div className="flex items-center justify-between">
              <DialogTitle className="text-base lg:text-lg font-semibold">Appointment Details</DialogTitle>
              <Button variant="ghost" size="sm" onClick={() => setSelectedAppointment(null)} className="h-8 w-8 p-0">
                <X className="h-4 w-4" />
              </Button>
            </div>
          </DialogHeader>

          {selectedAppointment && (
            <div className="px-4 lg:px-6 pb-4 lg:pb-6">
              {/* Appointment Summary */}
              <div className="mb-6">
                <h3 className="font-medium mb-4 text-sm lg:text-base">Appointment Summary</h3>
                <div className="flex items-center space-x-3 mb-4">
                  <Avatar className="h-10 w-10 lg:h-12 lg:w-12">
                    <AvatarImage
                      src={selectedAppointment.doctor.avatar || "/placeholder.svg"}
                      alt={selectedAppointment.doctor.name}
                    />
                    <AvatarFallback>{selectedAppointment.doctor.initials}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-foreground text-sm lg:text-base truncate">
                      {selectedAppointment.doctor.name}
                    </p>
                    <p className="text-xs lg:text-sm text-muted-foreground">{selectedAppointment.specialty}</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Appointment Date:</span>
                    <span className="font-medium text-right">
                      {selectedAppointment.date} - {selectedAppointment.time}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Appointment Status:</span>
                    <Badge className={getStatusColor(selectedAppointment.status)} size="sm">
                      {selectedAppointment.status}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Appointment Details */}
              <div className="mb-6">
                <h3 className="font-medium mb-4 text-sm lg:text-base">Appointment Details</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Appointment Type:</span>
                    <span className="text-right">{selectedAppointment.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Location:</span>
                    <span className="text-right">{selectedAppointment.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Doctors Note:</span>
                    <span className="text-right">{selectedAppointment.doctorsNote}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Booking Ref ID:</span>
                    <span className="font-mono text-right text-xs lg:text-sm">{selectedAppointment.bookingRef}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="outline"
                  className="flex-1 bg-transparent"
                  onClick={() => setSelectedAppointment(null)}
                >
                  Back
                </Button>
                <Button className="flex-1 bg-primary hover:bg-primary/90">Reschedule</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
