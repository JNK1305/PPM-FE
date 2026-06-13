'use client';

import { useTranslations } from 'next-intl';
import { Users, Calendar, TrendingUp, DollarSign, AlertCircle, Clock } from 'lucide-react';
import GlassCard from '@/components/shared/GlassCard';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const revenueData = [
  { month: 'Jan', revenue: 15000, sessions: 12 },
  { month: 'Feb', revenue: 18000, sessions: 14 },
  { month: 'Mar', revenue: 22000, sessions: 18 },
  { month: 'Apr', revenue: 25000, sessions: 20 },
  { month: 'May', revenue: 28000, sessions: 22 },
  { month: 'Jun', revenue: 32000, sessions: 25 },
];

const appointmentData = [
  { day: 'Mon', completed: 3, pending: 1, cancelled: 0 },
  { day: 'Tue', completed: 4, pending: 2, cancelled: 0 },
  { day: 'Wed', completed: 3, pending: 0, cancelled: 1 },
  { day: 'Thu', completed: 5, pending: 1, cancelled: 0 },
  { day: 'Fri', completed: 4, pending: 2, cancelled: 0 },
  { day: 'Sat', completed: 2, pending: 1, cancelled: 0 },
];

export default function AdminDashboard() {
  const t = useTranslations('dashboard');

  const stats = [
    {
      icon: Users,
      label: 'Total Patients',
      value: '127',
      change: '+12% from last month',
      bgColor: 'bg-primary/10',
      iconColor: 'text-primary',
    },
    {
      icon: Calendar,
      label: 'This Month Sessions',
      value: '48',
      change: '+5 from last month',
      bgColor: 'bg-secondary/10',
      iconColor: 'text-secondary',
    },
    {
      icon: DollarSign,
      label: 'Monthly Revenue',
      value: '₹32,000',
      change: '+₹4,000 from last month',
      bgColor: 'bg-accent/10',
      iconColor: 'text-accent',
    },
    {
      icon: AlertCircle,
      label: 'Pending Consultations',
      value: '5',
      change: '2 awaiting payment',
      bgColor: 'bg-red-100 dark:bg-red-900/20',
      iconColor: 'text-red-600 dark:text-red-400',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Welcome Back, Miss Pooja
        </h1>
        <p className="text-muted-foreground">
          Here's your practice performance overview
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <GlassCard key={idx} className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-bold text-foreground mb-2">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {stat.change}
                  </p>
                </div>
                <div className={`${stat.bgColor} p-3 rounded-lg`}>
                  <Icon className={`${stat.iconColor}`} size={24} />
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Revenue Trend
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis stroke="var(--muted-foreground)" />
              <YAxis stroke="var(--muted-foreground)" />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  border: `1px solid var(--border)`,
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="var(--primary)"
                strokeWidth={2}
                dot={{ fill: 'var(--primary)' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Appointments Chart */}
        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Weekly Appointments
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={appointmentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis stroke="var(--muted-foreground)" />
              <YAxis stroke="var(--muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  border: `1px solid var(--border)`,
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Bar dataKey="completed" fill="var(--primary)" />
              <Bar dataKey="pending" fill="var(--accent)" />
              <Bar dataKey="cancelled" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Clock className="text-primary" size={24} />
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">
                Today's Schedule
              </h4>
              <p className="text-sm text-muted-foreground">
                3 sessions scheduled
              </p>
              <button className="mt-3 text-sm font-medium text-primary hover:text-primary/80">
                View Schedule
              </button>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-accent/10 rounded-lg">
              <FileText className="text-accent" size={24} />
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">
                New Consultations
              </h4>
              <p className="text-sm text-muted-foreground">
                2 new inquiries
              </p>
              <button className="mt-3 text-sm font-medium text-accent hover:text-accent/80">
                Review Inquiries
              </button>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-lg">
              <AlertCircle className="text-red-600 dark:text-red-400" size={24} />
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">
                Pending Payments
              </h4>
              <p className="text-sm text-muted-foreground">
                ₹15,000 awaiting
              </p>
              <button className="mt-3 text-sm font-medium text-red-600 dark:text-red-400 hover:opacity-80">
                Follow Up
              </button>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

import { FileText } from 'lucide-react';
