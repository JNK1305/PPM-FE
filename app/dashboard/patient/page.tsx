'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Heart, Calendar, TrendingUp, Clock, ArrowRight, Smile } from 'lucide-react'
import GlassCard from '@/components/shared/GlassCard'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'

const statCards = [
  {
    icon: Heart,
    label: 'Total Sessions',
    value: '12',
    subtext: '3 completed this month',
    color: 'from-rose-400 to-pink-500',
  },
  {
    icon: TrendingUp,
    label: 'Streak',
    value: '5 days',
    subtext: 'Keep up the momentum!',
    color: 'from-amber-400 to-orange-500',
  },
  {
    icon: Calendar,
    label: 'Next Session',
    value: 'Tomorrow',
    subtext: '2:00 PM with Miss Pooja',
    color: 'from-emerald-400 to-teal-500',
  },
  {
    icon: Smile,
    label: 'Mood Score',
    value: '7.2/10',
    subtext: 'Improving steadily',
    color: 'from-blue-400 to-cyan-500',
  },
]

const moodData = [
  { date: 'Mon', mood: 5 },
  { date: 'Tue', mood: 6 },
  { date: 'Wed', mood: 5 },
  { date: 'Thu', mood: 7 },
  { date: 'Fri', mood: 7 },
  { date: 'Sat', mood: 8 },
  { date: 'Sun', mood: 7 },
]

const upcomingAppointments = [
  {
    date: 'Tomorrow',
    time: '2:00 PM',
    type: 'Individual Therapy',
    therapist: 'Miss Pooja',
    sessionType: 'online',
  },
  {
    date: 'Thursday, Mar 28',
    time: '3:00 PM',
    type: 'Anxiety Counseling',
    therapist: 'Miss Pooja',
    sessionType: 'offline',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export default function PatientDashboard() {
  return (
    <motion.div
      className="space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Welcome Section */}
      <motion.div variants={itemVariants}>
        <div className="text-center sm:text-left mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
            Welcome back, Sarah! 👋
          </h1>
          <p className="text-muted-foreground">
            You&apos;re making great progress on your wellness journey.
          </p>
        </div>
      </motion.div>

      {/* Stat Cards */}
      <motion.div
        variants={containerVariants}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {statCards.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div key={index} variants={itemVariants}>
              <GlassCard className="h-full">
                <div className="space-y-3">
                  <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${stat.color} text-white`}>
                    <Icon size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-2">{stat.subtext}</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Mood Trend Chart */}
        <motion.div variants={itemVariants}>
          <GlassCard>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-foreground">Weekly Mood Trend</h2>
                <Link href="/dashboard/patient/mood-tracker" className="text-xs text-primary hover:text-primary/80">
                  View Details
                </Link>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={moodData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e8e3d8" />
                  <XAxis dataKey="date" stroke="#6b6b6b" />
                  <YAxis domain={[0, 10]} stroke="#6b6b6b" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: 'none',
                      borderRadius: '8px',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="mood"
                    stroke="#8BA888"
                    strokeWidth={3}
                    dot={{ fill: '#D4AF37', r: 5 }}
                    isAnimationActive={true}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={itemVariants} className="space-y-6">
          <GlassCard>
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-foreground">Quick Actions</h2>
              <div className="space-y-3">
                <Link
                  href="/dashboard/patient/appointments"
                  className="flex items-center justify-between p-3 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <Calendar size={20} className="text-primary" />
                    <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                      Book New Session
                    </span>
                  </div>
                  <ArrowRight size={16} className="text-primary opacity-0 group-hover:opacity-100 transition-all" />
                </Link>

                <Link
                  href="/dashboard/patient/mood-tracker"
                  className="flex items-center justify-between p-3 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <Smile size={20} className="text-primary" />
                    <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                      Log Your Mood
                    </span>
                  </div>
                  <ArrowRight size={16} className="text-primary opacity-0 group-hover:opacity-100 transition-all" />
                </Link>

                <Link
                  href="/dashboard/patient/journal"
                  className="flex items-center justify-between p-3 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <Heart size={20} className="text-primary" />
                    <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                      Write in Journal
                    </span>
                  </div>
                  <ArrowRight size={16} className="text-primary opacity-0 group-hover:opacity-100 transition-all" />
                </Link>
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-foreground">Tips for Today</h2>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Practice deep breathing for 5 minutes</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Take a 20-minute walk outside</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Journal about your feelings</span>
                </li>
              </ul>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Upcoming Appointments */}
      <motion.div variants={itemVariants}>
        <GlassCard>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">Upcoming Sessions</h2>
              <Link href="/dashboard/patient/appointments" className="text-xs text-primary hover:text-primary/80">
                See All
              </Link>
            </div>

            <div className="space-y-3">
              {upcomingAppointments.map((apt, index) => (
                <div key={index} className="p-4 rounded-lg bg-secondary/50 border border-border/50">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-semibold text-foreground">{apt.type}</p>
                      <p className="text-sm text-muted-foreground">{apt.therapist}</p>
                    </div>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      apt.sessionType === 'online'
                        ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                        : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                    }`}>
                      {apt.sessionType === 'online' ? 'Online' : 'In-Person'}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-2">
                      <Calendar size={16} />
                      {apt.date}
                    </span>
                    <span className="flex items-center gap-2">
                      <Clock size={16} />
                      {apt.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  )
}
