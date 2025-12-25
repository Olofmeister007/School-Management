
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  DollarSign,
  Calendar,
  Clock,
  MessageSquare,
  Settings,
  LogOut,
} from "lucide-react"
import { Button } from "@/app/components/ui/button"
import Link from "next/link"
import logo from "@/public/logo.png"

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-black text-white">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary">
            <img src={logo.src} alt="Logo" className="h-6 w-6" />
          </div>
          <span className="text-lg font-semibold">Maruf</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          <Link href="/">
            <Button variant="ghost" className="w-full justify-start bg-sidebar-accent text-white">
              <LayoutDashboard className="mr-3 h-5 w-5" />
              Dashboard
            </Button>
          </Link>
          <Link href="/teachers">
            <Button
              variant="ghost"
              className="w-full justify-start text-white hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            >
              <Users className="mr-3 h-5 w-5" />
              Teachers
            </Button>
          </Link>
          <Link href="/students">
            <Button
              variant="ghost"
              className="w-full justify-start text-white hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            >
              <GraduationCap className="mr-3 h-5 w-5" />
              Students
            </Button>
          </Link>
          <Link href="/fees">
            <Button
              variant="ghost"
              className="w-full justify-start text-white hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            >
              <DollarSign className="mr-3 h-5 w-5" />
              Fees
            </Button>
          </Link>
          <Link href="/calendar">
            <Button
              variant="ghost"
              className="w-full justify-start text-white hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            >
              <Calendar className="mr-3 h-5 w-5" />
              Calendar
            </Button>
          </Link>
          <Link href="/timetable">
            <Button
              variant="ghost"
              className="w-full justify-start text-white hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            >
              <Clock className="mr-3 h-5 w-5" />
              Time Table
            </Button>
          </Link>
          <Link href="/message">
            <Button
              variant="ghost"
              className="w-full justify-start text-white hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            >
              <MessageSquare className="mr-3 h-5 w-5" />
              Message
            </Button>
          </Link>
          <Link href="/settings">
            <Button
              variant="ghost"
              className="w-full justify-start text-white hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            >
              <Settings className="mr-3 h-5 w-5" />
              Settings
            </Button>
          </Link>
        </nav>

        {/* Log Out */}
        <div className="border-t border-sidebar-border p-4">
          <Button
            variant="ghost"
            className="w-full justify-start text-white hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          >
            <LogOut className="mr-3 h-5 w-5" />
            Log Out
          </Button>
        </div>
      </div>
    </aside>
  )
}
