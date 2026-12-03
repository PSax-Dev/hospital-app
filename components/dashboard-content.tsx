"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, FileText, CreditCard, Download, User, TestTube, Pill } from "lucide-react"

interface DashboardContentProps {
  hasUpcomingAppointment: boolean
}

export function DashboardContent({ hasUpcomingAppointment }: DashboardContentProps) {
  return (
    <div className="p-4 lg:p-6 space-y-6">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="xl:col-span-2 space-y-6">
          {/* Greeting Card */}
          <Card className="bg-white/80 backdrop-blur-md border border-white/20 shadow-lg rounded-lg">
            <CardHeader>
              <CardTitle className="text-xl lg:text-2xl text-balance">
                {hasUpcomingAppointment ? "Good Morning, Success!" : "Good Morning, Success!"}
              </CardTitle>
              <CardDescription className="text-sm lg:text-base">
                {hasUpcomingAppointment
                  ? "You have an upcoming appointment today."
                  : "You have no upcoming appointment today."}
              </CardDescription>
            </CardHeader>
            {hasUpcomingAppointment && (
              <CardContent>
                <div className="bg-green-50 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-start sm:items-center space-x-3">
                    <div className="bg-green-100 p-2 rounded-lg flex-shrink-0">
                      <Calendar className="h-5 w-5 text-green-600" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-foreground text-sm lg:text-base">
                        Annual Check-up with Dr. Ubadineke Clement
                      </h3>
                      <p className="text-xs lg:text-sm text-muted-foreground">Today, Sep 20, 2025 at 11:00AM</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="self-start sm:self-auto bg-transparent">
                    View Details
                  </Button>
                </div>
              </CardContent>
            )}
          </Card>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card className="bg-white/80 backdrop-blur-md border border-white/20 shadow-lg rounded-lg hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-4 lg:p-6 text-center">
                <div className="bg-green-100 w-10 h-10 lg:w-12 lg:h-12 rounded-lg flex items-center justify-center mx-auto mb-3 lg:mb-4">
                  <Calendar className="h-5 w-5 lg:h-6 lg:w-6 text-green-600" />
                </div>
                <h3 className="font-semibold mb-2 text-sm lg:text-base">Book Appointment</h3>
                <p className="text-xs lg:text-sm text-muted-foreground">Schedule your next visit</p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-md border border-white/20 shadow-lg rounded-lg hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-4 lg:p-6 text-center">
                <div className="bg-green-100 w-10 h-10 lg:w-12 lg:h-12 rounded-lg flex items-center justify-center mx-auto mb-3 lg:mb-4">
                  <FileText className="h-5 w-5 lg:h-6 lg:w-6 text-green-600" />
                </div>
                <h3 className="font-semibold mb-2 text-sm lg:text-base">Medical Records</h3>
                <p className="text-xs lg:text-sm text-muted-foreground">Access your health history</p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-md border border-white/20 shadow-lg rounded-lg hover:shadow-md transition-shadow cursor-pointer sm:col-span-2 lg:col-span-1">
              <CardContent className="p-4 lg:p-6 text-center">
                <div className="bg-orange-100 w-10 h-10 lg:w-12 lg:h-12 rounded-lg flex items-center justify-center mx-auto mb-3 lg:mb-4">
                  <CreditCard className="h-5 w-5 lg:h-6 lg:w-6 text-orange-600" />
                </div>
                <h3 className="font-semibold mb-2 text-sm lg:text-base">Pay Bills</h3>
                <p className="text-xs lg:text-sm text-muted-foreground">View and pay your Invoices</p>
              </CardContent>
            </Card>
          </div>

          {/* Upcoming Appointments */}
          <Card className="bg-white/80 backdrop-blur-md border border-white/20 shadow-lg rounded-lg">
            <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <CardTitle className="text-lg lg:text-xl">Upcoming Appointments</CardTitle>
              {hasUpcomingAppointment && (
                <Button variant="link" className="text-green-600 self-start sm:self-auto">
                  View All
                </Button>
              )}
            </CardHeader>
            <CardContent>
              {hasUpcomingAppointment ? (
                <div className="space-y-4">
                  <div className="hidden lg:block">
                    <div className="grid grid-cols-4 gap-4 text-sm font-medium text-muted-foreground border-b pb-2">
                      <div>DOCTOR</div>
                      <div>TYPE</div>
                      <div>DATE</div>
                      <div>STATUS</div>
                    </div>

                    <div className="space-y-3 mt-4">
                      <div className="grid grid-cols-4 gap-4 items-center py-2">
                        <div className="font-medium">Dr. Ubadineke Clement</div>
                        <div className="text-muted-foreground">Annual Check-up</div>
                        <div className="text-muted-foreground">Aug 5, 2025 • 10:30 AM</div>
                        <div>
                          <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100">
                            Approved
                          </Badge>
                        </div>
                      </div>

                      <div className="grid grid-cols-4 gap-4 items-center py-2">
                        <div className="font-medium">Dr. Ubadineke Clement</div>
                        <div className="text-muted-foreground">Dermatology</div>
                        <div className="text-muted-foreground">Aug 5, 2025 • 10:30 AM</div>
                        <div>
                          <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100">
                            Approved
                          </Badge>
                        </div>
                      </div>

                      <div className="grid grid-cols-4 gap-4 items-center py-2">
                        <div className="font-medium">Dr. Ubadineke Clement</div>
                        <div className="text-muted-foreground">Annual Check-up</div>
                        <div className="text-muted-foreground">Aug 5, 2025 • 10:30 AM</div>
                        <div>
                          <Badge variant="secondary" className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
                            Pending
                          </Badge>
                        </div>
                      </div>

                      <div className="grid grid-cols-4 gap-4 items-center py-2">
                        <div className="font-medium">Dr. Ubadineke Clement</div>
                        <div className="text-muted-foreground">Annual Check-up</div>
                        <div className="text-muted-foreground">Aug 5, 2025 • 10:30 AM</div>
                        <div>
                          <Badge variant="secondary" className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
                            Pending
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:hidden space-y-3">
                    <div className="border rounded-lg p-4 space-y-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">Dr. Ubadineke Clement</p>
                          <p className="text-sm text-muted-foreground">Annual Check-up</p>
                        </div>
                        <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100">
                          Approved
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Aug 5, 2025 • 10:30 AM</p>
                    </div>

                    <div className="border rounded-lg p-4 space-y-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">Dr. Ubadineke Clement</p>
                          <p className="text-sm text-muted-foreground">Dermatology</p>
                        </div>
                        <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100">
                          Approved
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Aug 5, 2025 • 10:30 AM</p>
                    </div>

                    <div className="border rounded-lg p-4 space-y-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">Dr. Ubadineke Clement</p>
                          <p className="text-sm text-muted-foreground">Annual Check-up</p>
                        </div>
                        <Badge variant="secondary" className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
                          Pending
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Aug 5, 2025 • 10:30 AM</p>
                    </div>

                    <div className="border rounded-lg p-4 space-y-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">Dr. Ubadineke Clement</p>
                          <p className="text-sm text-muted-foreground">Annual Check-up</p>
                        </div>
                        <Badge variant="secondary" className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
                          Pending
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Aug 5, 2025 • 10:30 AM</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 lg:py-12">
                  <div className="mb-4 lg:mb-6">
                    <img
                      src="/empty-state-appointment.png"
                      alt="No appointments"
                      className="mx-auto w-48 lg:w-64 h-auto opacity-80"
                    />
                  </div>
                  <p className="text-muted-foreground mb-4 text-sm lg:text-base">No upcoming appointment booked yet!</p>
                  <Button className="bg-green-600 hover:bg-green-700 text-white">Book an Appointment</Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Content */}
        <div className="space-y-6">
          {/* Recent Activity */}
          <Card className="bg-white/80 backdrop-blur-md border border-white/20 shadow-lg rounded-lg">
            <CardHeader>
              <CardTitle className="text-lg lg:text-xl">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="bg-green-100 p-2 rounded-lg flex-shrink-0">
                  <User className="h-4 w-4 text-green-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm">
                    {hasUpcomingAppointment ? "Appointment Scheduled" : "Account Created"}
                  </p>
                  <p className="text-xs text-muted-foreground">Sep 30, 2025</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="bg-orange-100 p-2 rounded-lg flex-shrink-0">
                  <TestTube className="h-4 w-4 text-orange-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm">
                    {hasUpcomingAppointment ? "Lab Results Received" : "Profile Information Updated"}
                  </p>
                  <p className="text-xs text-muted-foreground">Sep 15, 2025</p>
                </div>
              </div>

              {hasUpcomingAppointment && (
                <div className="flex items-start space-x-3">
                  <div className="bg-green-100 p-2 rounded-lg flex-shrink-0">
                    <Pill className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">Medication Refill Requested</p>
                    <p className="text-xs text-muted-foreground">Sep 10, 2025</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Lab Results */}
          <Card className="bg-white/80 backdrop-blur-md border border-white/20 shadow-lg rounded-lg">
            <CardHeader>
              <CardTitle className="text-lg lg:text-xl">Recent Lab Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center space-x-3 min-w-0 flex-1">
                  <div className="bg-green-100 p-2 rounded-lg flex-shrink-0">
                    <TestTube className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-sm truncate">Blood Panel Test</p>
                    <p className="text-xs text-muted-foreground">Sep 30, 2025</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="flex-shrink-0">
                  <Download className="h-4 w-4 text-green-600" />
                </Button>
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="flex items-center space-x-3 min-w-0 flex-1">
                  <div className="bg-green-100 p-2 rounded-lg flex-shrink-0">
                    <TestTube className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-sm truncate">Cholesterol Test</p>
                    <p className="text-xs text-muted-foreground">Sep 30, 2025</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="flex-shrink-0">
                  <Download className="h-4 w-4 text-green-600" />
                </Button>
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="flex items-center space-x-3 min-w-0 flex-1">
                  <div className="bg-green-100 p-2 rounded-lg flex-shrink-0">
                    <TestTube className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-sm truncate">Blood Panel Test</p>
                    <p className="text-xs text-muted-foreground">Sep 30, 2025</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="flex-shrink-0">
                  <Download className="h-4 w-4 text-green-600" />
                </Button>
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="flex items-center space-x-3 min-w-0 flex-1">
                  <div className="bg-green-100 p-2 rounded-lg flex-shrink-0">
                    <TestTube className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-sm truncate">Blood Panel Test</p>
                    <p className="text-xs text-muted-foreground">Sep 30, 2025</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="flex-shrink-0">
                  <Download className="h-4 w-4 text-green-600" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
