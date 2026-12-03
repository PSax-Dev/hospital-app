"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { UserPlus, Database, FileText, LogOut, Menu, X, MessageSquare } from "lucide-react"
import { usePathname, useRouter } from "next/navigation"
import Link from "next/link"
import { toast } from "sonner"
import Image from "next/image"

const sidebarItems = [
  {
    title: "Register Patient",
    icon: UserPlus,
    href: "/dashboard?tab=register-patient",
  },
  {
    title: "Patient Database",
    icon: Database,
    href: "/dashboard?tab=patient-database",
  },
  {
    title: "Medical Records",
    icon: FileText,
    href: "/dashboard?tab=medical-records",
  },
  {
    title: "Conversations",
    icon: MessageSquare,
    href: "/dashboard?tab=conversations",
  },
]

interface DashboardSidebarProps {
  isMobileMenuOpen?: boolean
  onMobileMenuToggle?: () => void
  activeTab?: string
}

export function DashboardSidebar({ isMobileMenuOpen = false, onMobileMenuToggle, activeTab }: DashboardSidebarProps) {
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    toast.success("Logged out successfully")
    router.push("/")
  }

  return (
    <>
      {isMobileMenuOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onMobileMenuToggle} />}

      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 h-screen bg-sidebar border-r border-sidebar-border flex flex-col transition-transform duration-300 ease-in-out",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div className="h-16 flex items-center justify-between px-6 border-b border-sidebar-border lg:justify-center">
          <div className="flex items-center gap-2">
            <Image src="/medical-logo.png" alt="Medical Logo" width={32} height={32} className="w-8 h-8" />
            <span className="ml-2 font-semibold text-lg lg:hidden text-sidebar-foreground">LUDE</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden text-sidebar-foreground hover:bg-sidebar-accent"
            onClick={onMobileMenuToggle}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6">
          <ul className="space-y-2">
            {sidebarItems.map((item) => {
              const Icon = item.icon
              const tabName = item.href.split("=")[1]
              const isActive = activeTab === tabName
              return (
                <li key={item.title}>
                  <Link href={item.href} onClick={onMobileMenuToggle}>
                    <Button
                      variant={isActive ? "default" : "ghost"}
                      className={cn(
                        "w-full justify-start h-11 px-3",
                        isActive
                          ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm border-l-[3px] border-l-sidebar-accent-foreground border-r-0 border-t-0 border-b-0 rounded-l-none"
                          : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground",
                      )}
                    >
                      <Icon className="mr-3 h-4 w-4 flex-shrink-0" />
                      <span className="truncate">{item.title}</span>
                    </Button>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-sidebar-border">
          <Button
            variant="ghost"
            className="w-full justify-start h-11 px-3 text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
            onClick={handleLogout}
          >
            <LogOut className="mr-3 h-4 w-4 flex-shrink-0" />
            <span className="truncate">Logout</span>
          </Button>
        </div>
      </div>
    </>
  )
}

export function MobileMenuButton({ onClick }: { onClick: () => void }) {
  return (
    <Button variant="ghost" size="sm" className="lg:hidden" onClick={onClick}>
      <Menu className="h-5 w-5" />
    </Button>
  )
}
