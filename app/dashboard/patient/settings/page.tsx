'use client'

import { motion } from 'framer-motion'
import { Bell, Lock, User, LogOut } from 'lucide-react'
import GlassCard from '@/components/shared/GlassCard'
import { toast } from 'sonner'

export default function SettingsPage() {
  const handleSave = () => {
    toast.success('Settings updated successfully!')
  }

  return (
    <motion.div className="space-y-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your account preferences.</p>
      </div>

      {/* Profile Section */}
      <GlassCard>
        <div className="space-y-6">
          <div className="flex items-center gap-4 pb-6 border-b border-border/50">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-2xl font-bold">
              S
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Sarah Johnson</h2>
              <p className="text-sm text-muted-foreground">sarah@example.com</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
              <input
                type="text"
                defaultValue="Sarah Johnson"
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email</label>
              <input
                type="email"
                defaultValue="sarah@example.com"
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
              <input
                type="tel"
                defaultValue="+91 98765 43210"
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <button onClick={handleSave} className="glass-button w-full sm:w-auto">
              Save Changes
            </button>
          </div>
        </div>
      </GlassCard>

      {/* Notification Settings */}
      <GlassCard>
        <div className="space-y-4">
          <div className="flex items-center gap-3 pb-4 border-b border-border/50">
            <Bell size={24} className="text-primary" />
            <h2 className="text-xl font-semibold text-foreground">Notifications</h2>
          </div>

          <div className="space-y-3">
            {['Appointment Reminders', 'Weekly Progress Reports', 'Wellness Tips'].map((setting) => (
              <div key={setting} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                <span className="font-medium text-foreground">{setting}</span>
                <input type="checkbox" defaultChecked className="rounded accent-primary" />
              </div>
            ))}
          </div>
        </div>
      </GlassCard>

      {/* Privacy Settings */}
      <GlassCard>
        <div className="space-y-4">
          <div className="flex items-center gap-3 pb-4 border-b border-border/50">
            <Lock size={24} className="text-primary" />
            <h2 className="text-xl font-semibold text-foreground">Privacy & Security</h2>
          </div>

          <button className="w-full px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors text-foreground font-medium text-left">
            Change Password
          </button>

          <div className="text-sm text-muted-foreground p-3 rounded-lg bg-secondary/50">
            <p>Last login: Today at 2:30 PM from Chrome on Mac</p>
          </div>
        </div>
      </GlassCard>

      {/* Logout */}
      <GlassCard>
        <button
          onClick={() => {
            toast.success('Logged out successfully!')
            window.location.href = '/auth/login'
          }}
          className="glass-button-outline w-full flex items-center justify-center gap-2 text-destructive border-destructive"
        >
          <LogOut size={20} />
          Logout
        </button>
      </GlassCard>
    </motion.div>
  )
}
