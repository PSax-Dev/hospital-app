"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Eye, EyeOff } from "lucide-react"
import { toast } from "sonner"
import api from "@/lib/api"
import type { LoginResponse } from "@/lib/types"
import Image from "next/image"

export default function LoginPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // Staff login state
  const [staffEmail, setStaffEmail] = useState("")
  const [staffPassword, setStaffPassword] = useState("")

  // Patient login state
  const [patientEmail, setPatientEmail] = useState("")
  const [patientPassword, setPatientPassword] = useState("")

  const handleStaffLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await api.post<LoginResponse>("/auth/login/admin", {
        email: staffEmail,
        password: staffPassword,
      })

      const data = response.data

      if (data.status === 200 && data.token) {
        // Store token and user data
        localStorage.setItem("token", data.token)
        localStorage.setItem("user", JSON.stringify(data.user))

        toast.success("Login successful! Welcome back.")
        router.push("/dashboard")
      } else {
        toast.error("Invalid credentials. Please try again.")
      }
    } catch (error) {
      console.error("[v0] Staff login error:", error)
      toast.error("Login failed. Please check your credentials.")
    } finally {
      setIsLoading(false)
    }
  }

  const handlePatientLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await api.post<LoginResponse>("/auth/login/patient", {
        email: patientEmail,
        password: patientPassword,
      })

      const data = response.data

      if (data.status === 200 && data.token) {
        // Store token and user data
        localStorage.setItem("token", data.token)
        localStorage.setItem("user", JSON.stringify(data.user))

        toast.success("Login successful! Welcome back.")
        router.push("/patient-portal")
      } else {
        toast.error("Invalid credentials. Please try again.")
      }
    } catch (error) {
      console.error("[v0] Patient login error:", error)
      toast.error("Login failed. Please check your credentials.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 right-10 w-32 h-32 rounded-full border-2 border-green-200"></div>
        <div className="absolute bottom-20 left-10 w-24 h-24 rounded-full border-2 border-green-200"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border-2 border-green-200 transform -rotate-45"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Image src="/medical-logo.png" alt="Medical Logo" width={40} height={40} className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-bold text-green-900 mb-2">LUDE</h1>
          <p className="text-green-700">Access your medical records and appointments</p>
        </div>

        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-md border-white/20">
          <CardHeader className="space-y-1 bg-green-50 rounded-t-lg">
            <CardTitle className="text-2xl text-center text-green-900">Sign In</CardTitle>
            <CardDescription className="text-center text-green-700">
              Choose your login type and enter credentials
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <Tabs defaultValue="staff" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6 bg-green-100">
                <TabsTrigger value="staff" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
                  Staff Login
                </TabsTrigger>
                <TabsTrigger
                  value="patient"
                  className="data-[state=active]:bg-green-600 data-[state=active]:text-white"
                >
                  Patient Login
                </TabsTrigger>
              </TabsList>

              {/* Staff Login */}
              <TabsContent value="staff">
                <form onSubmit={handleStaffLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="staff-email" className="text-green-900">
                      Email
                    </Label>
                    <Input
                      id="staff-email"
                      type="email"
                      placeholder="admin1@example.com"
                      value={staffEmail}
                      onChange={(e) => setStaffEmail(e.target.value)}
                      required
                      className="h-11 border-green-200 focus:border-green-600 focus:ring-green-600"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="staff-password" className="text-green-900">
                      Password
                    </Label>
                    <div className="relative">
                      <Input
                        id="staff-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={staffPassword}
                        onChange={(e) => setStaffPassword(e.target.value)}
                        required
                        className="h-11 pr-10 border-green-200 focus:border-green-600 focus:ring-green-600"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4 text-green-600" />
                        ) : (
                          <Eye className="h-4 w-4 text-green-600" />
                        )}
                      </Button>
                    </div>
                  </div>
                  <Button
                    type="submit"
                    className="w-full h-11 text-base font-medium bg-green-600 hover:bg-green-700 text-white"
                    disabled={isLoading}
                  >
                    {isLoading ? "Signing in..." : "Sign In as Staff"}
                  </Button>
                </form>
              </TabsContent>

              {/* Patient Login */}
              <TabsContent value="patient">
                <form onSubmit={handlePatientLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="patient-email" className="text-green-900">
                      Email
                    </Label>
                    <Input
                      id="patient-email"
                      type="email"
                      placeholder="patient1@example.com"
                      value={patientEmail}
                      onChange={(e) => setPatientEmail(e.target.value)}
                      required
                      className="h-11 border-green-200 focus:border-green-600 focus:ring-green-600"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="patient-password" className="text-green-900">
                      Password
                    </Label>
                    <div className="relative">
                      <Input
                        id="patient-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={patientPassword}
                        onChange={(e) => setPatientPassword(e.target.value)}
                        required
                        className="h-11 pr-10 border-green-200 focus:border-green-600 focus:ring-green-600"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4 text-green-600" />
                        ) : (
                          <Eye className="h-4 w-4 text-green-600" />
                        )}
                      </Button>
                    </div>
                  </div>
                  <Button
                    type="submit"
                    className="w-full h-11 text-base font-medium bg-green-600 hover:bg-green-700 text-white"
                    disabled={isLoading}
                  >
                    {isLoading ? "Signing in..." : "Sign In as Patient"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <div className="mt-8 text-center">
          <p className="text-xs text-green-700">Protected by industry-standard encryption and HIPAA compliance</p>
        </div>
      </div>
    </div>
  )
}
