"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Search, Bell, ChevronDown } from "lucide-react"
import { MobileMenuButton } from "./dashboard-sidebar"

interface DashboardHeaderProps {
  onMobileMenuToggle?: () => void
}

export function DashboardHeader({ onMobileMenuToggle }: DashboardHeaderProps) {
  return (
    <header className="h-16 bg-sidebar border-b border-sidebar-border flex items-center justify-between px-4 lg:px-6">
      <div className="flex items-center flex-1 space-x-4">
        {onMobileMenuToggle && <MobileMenuButton onClick={onMobileMenuToggle} />}

        {/* Search */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-sidebar-foreground/60" />
            <Input
              type="search"
              placeholder="Search"
              className="pl-10 h-9 bg-white/20 border-white/20 focus-visible:ring-1 focus-visible:ring-white/40 w-full text-sidebar-foreground placeholder:text-sidebar-foreground/60"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-2 lg:space-x-4">
        {/* Notifications */}
        <Button variant="ghost" size="sm" className="relative text-sidebar-foreground hover:bg-white/10">
          <Bell className="h-4 w-4" />
          <span className="absolute -top-1 -right-1 h-2 w-2 bg-white rounded-full" />
        </Button>

        {/* User Profile */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="flex items-center space-x-2 h-9 px-2 text-sidebar-foreground hover:bg-white/10"
            >
              <Avatar className="h-7 w-7">
                <AvatarImage src="/professional-person.png" alt="Success Zics" />
                <AvatarFallback className="text-xs">SZ</AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium hidden sm:inline">Success Zics</span>
              <ChevronDown className="h-3 w-3 text-sidebar-foreground/60" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem>Profile Settings</DropdownMenuItem>
            <DropdownMenuItem>Account</DropdownMenuItem>
            <DropdownMenuItem>Privacy</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">Sign Out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
