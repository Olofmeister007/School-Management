"use client"

import { useState } from "react"
import { ArrowLeft, Bell, MessageSquare, Settings, Menu, Search, X } from "lucide-react"
import { Button } from "@/app/components/ui/button"
import { Input } from "@/app/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/app/components/ui/avatar"

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchExpanded, setSearchExpanded] = useState(false)

  return (
    <header className="flex items-center justify-between border-b border-border bg-background px-4 py-2 md:px-6">
      {searchExpanded ? (
        <div className="flex w-full items-center gap-2 sm:hidden">
          <Button variant="ghost" size="icon" className="h-9 w-9 shrink-0" onClick={() => setSearchExpanded(false)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input type="search" placeholder="Search" className="w-full bg-muted/50 pl-10" autoFocus />
          </div>
          <Button variant="ghost" size="icon" className="h-9 w-9 shrink-0" onClick={() => setSearchExpanded(false)}>
            <X className="h-5 w-5" />
          </Button>
        </div>
      ) : (
        <>
          {/* Left Section */}
          <div className="flex items-center gap-2 md:gap-4">
            <div className="relative md:hidden">
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9"
                aria-label="Toggle menu"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                <Menu className="h-5 w-5" />
              </Button>

              {/* Mobile dropdown menu */}
              {menuOpen && (
                <div className="absolute left-0 top-12 z-50 w-48 rounded-lg border bg-background p-2 shadow-lg">
                  <Button variant="ghost" size="sm" className="w-full justify-start">
                    <Bell className="mr-2 h-4 w-4" />
                    Notifications
                  </Button>
                  <Button variant="ghost" size="sm" className="w-full justify-start">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Messages
                  </Button>
                  <Button variant="ghost" size="sm" className="w-full justify-start">
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </Button>
                </div>
              )}
            </div>

            <Button variant="ghost" size="icon" className="hidden h-9 w-9 sm:flex">
              <ArrowLeft className="h-5 w-5" />
            </Button>

            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search"
                className="w-[200px] bg-muted/50 pl-10 md:w-[300px] lg:w-[400px]"
              />
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-1 md:gap-2">
            <Button variant="ghost" size="icon" className="h-9 w-9 sm:hidden" onClick={() => setSearchExpanded(true)}>
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <Bell className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hidden h-9 w-9 sm:flex">
              <MessageSquare className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hidden h-9 w-9 md:flex">
              <Settings className="h-5 w-5" />
            </Button>
            <Avatar className="h-9 w-9">
              <AvatarImage src="/user-profile-illustration.png" alt="User" />
              <AvatarFallback>DR</AvatarFallback>
            </Avatar>
          </div>
        </>
      )}
    </header>
  )
}
