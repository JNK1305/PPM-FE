'use client'

import { ReactNode, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Home,
  Calendar,
  SmilePlus,
  BookOpen,
  Lightbulb,
  Download,
  History,
  LogOut,
  Menu,
  X,
  Settings,
} from 'lucide-react'
import ThemeToggle from '@/components/shared/ThemeToggle'

const navItems = [
  { href: '/dashboard/patient', label: 'Overview', icon: Home },
  { href: '/dashboard/patient/appointments', label: 'Appointments', icon: Calendar },
  { href: '/dashboard/patient/mood-tracker', label: 'Mood Tracker', icon: SmilePlus },
  { href: '/dashboard/patient/journal', label: 'Journal', icon: BookOpen },
  { href: '/dashboard/patient/wellness-assistant', label: 'Wellness Assistant', icon: Lightbulb },
  { href: '/dashboard/patient/resources', label: 'Resources', icon: Download },
  { href: '/dashboard/patient/session-history', label: 'Session History', icon: History },
]

export default function PatientDashboardLayout({ children }: { children: ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <motion.aside
        className={`fixed md:relative top-16 md:top-0 left-0 h-[calc(100vh-64px)] md:h-screen w-64 bg-background border-r border-border/50 z-40 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        } transition-transform duration-300`}
      >
        <nav className="p-6 space-y-2 h-full flex flex-col">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-all group"
                onClick={() => setIsSidebarOpen(false)}
              >
                <Icon size={20} className="group-hover:text-primary transition-colors" />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            )
          })}

          {/* Spacer */}
          <div className="flex-1" />

          {/* Bottom Actions */}
          <div className="space-y-2 pt-4 border-t border-border/50">
            <Link
              href="/dashboard/patient/settings"
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-all group"
            >
              <Settings size={20} className="group-hover:text-primary transition-colors" />
              <span className="text-sm font-medium">Settings</span>
            </Link>
            <button
              onClick={() => {
                // Logout
                window.location.href = '/auth/login'
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all group"
            >
              <LogOut size={20} className="group-hover:text-destructive transition-colors" />
              <span className="text-sm font-medium">Logout</span>
            </button>
          </div>
        </nav>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-30 h-16 border-b border-border/50 bg-background/80 backdrop-blur-md px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="md:hidden inline-flex items-center justify-center rounded-lg hover:bg-muted p-2"
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <h1 className="text-lg font-semibold text-foreground hidden sm:block">Patient Dashboard</h1>
          </div>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <div className="flex items-center gap-3 pl-4 border-l border-border/50">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
                S
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-foreground">Sarah</p>
                <p className="text-xs text-muted-foreground">Patient</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-4 sm:p-6 lg:p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
