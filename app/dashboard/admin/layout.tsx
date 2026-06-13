'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import ThemeToggle from '@/components/shared/ThemeToggle';
import IntlLanguageSwitcher from '@/components/shared/IntlLanguageSwitcher';

const adminMenuItems = [
  {
    icon: LayoutDashboard,
    label: 'Dashboard',
    href: '/dashboard/admin',
  },
  {
    icon: Users,
    label: 'Patients',
    href: '/dashboard/admin/patients',
  },
  {
    icon: Calendar,
    label: 'Appointments',
    href: '/dashboard/admin/appointments',
  },
  {
    icon: FileText,
    label: 'Resources',
    href: '/dashboard/admin/resources',
  },
  {
    icon: BarChart3,
    label: 'Analytics',
    href: '/dashboard/admin/analytics',
  },
  {
    icon: Settings,
    label: 'Settings',
    href: '/dashboard/admin/settings',
  },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const t = useTranslations('dashboard');

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-card border-r border-border transform transition-transform duration-200 md:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-border px-6">
          <Link href="/dashboard/admin" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-sm font-bold text-white">A</span>
            </div>
            <span className="font-bold text-foreground text-sm">AOSM</span>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="space-y-2 p-4">
          {adminMenuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium text-foreground hover:bg-primary/10 hover:text-primary transition-colors"
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 border-t border-border p-4 space-y-2">
          <button className="w-full flex items-center gap-2 px-4 py-2 text-sm font-medium text-foreground hover:bg-destructive/10 hover:text-destructive rounded-lg transition-colors">
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="md:ml-64">
        {/* Header */}
        <header className="sticky top-0 z-30 border-b border-border bg-card/50 backdrop-blur-md">
          <div className="flex h-16 items-center justify-between px-6">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden"
            >
              <Menu size={24} />
            </button>

            <div className="flex-1" />

            <div className="flex items-center gap-4">
              <IntlLanguageSwitcher />
              <ThemeToggle />
              <button className="relative h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                P
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
