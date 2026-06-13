'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Calendar, Clock, MapPin, Video, Phone, ArrowRight, Plus, X } from 'lucide-react'
import GlassCard from '@/components/shared/GlassCard'

const upcomingAppointments = [
  {
    id: 1,
    service: 'Individual Therapy',
    date: 'Tomorrow',
    dateTime: '2024-03-22T14:00',
    time: '2:00 PM',
    therapist: 'Miss Pooja',
    type: 'online',
  },
  {
    id: 2,
    service: 'Anxiety Counseling',
    date: 'Thursday, Mar 28',
    dateTime: '2024-03-28T15:00',
    time: '3:00 PM',
    therapist: 'Miss Pooja',
    type: 'offline',
  },
]

const pastAppointments = [
  {
    id: 3,
    service: 'Stress Management',
    date: 'Mar 15, 2024',
    time: '2:00 PM',
    therapist: 'Miss Pooja',
    notes: 'Discussed breathing techniques and progress on coping strategies.',
  },
  {
    id: 4,
    service: 'Individual Therapy',
    date: 'Mar 8, 2024',
    time: '3:30 PM',
    therapist: 'Miss Pooja',
    notes: 'Explored childhood patterns affecting current relationships.',
  },
]

export default function AppointmentsPage() {
  return (
    <motion.div
      className="space-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">My Appointments</h1>
          <p className="text-muted-foreground">Manage your therapy sessions.</p>
        </div>
        <Link href="/appointment-booking" className="glass-button flex items-center gap-2">
          <Plus size={20} />
          New Appointment
        </Link>
      </div>

      {/* Upcoming Appointments */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-foreground">Upcoming Sessions</h2>
        {upcomingAppointments.map((apt) => (
          <motion.div key={apt.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <GlassCard>
              <div className="flex items-start justify-between">
                <div className="flex-1 space-y-3">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{apt.service}</h3>
                    <p className="text-sm text-muted-foreground">{apt.therapist}</p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-6">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar size={16} />
                      <span className="text-sm">{apt.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock size={16} />
                      <span className="text-sm">{apt.time}</span>
                    </div>
                    {apt.type === 'online' ? (
                      <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                        <Video size={16} />
                        <span className="text-sm">Online Video Call</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                        <MapPin size={16} />
                        <span className="text-sm">In-Person</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="px-4 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 font-medium transition-colors text-sm">
                    Reschedule
                  </button>
                  <button className="p-2 rounded-lg hover:bg-destructive/10 transition-colors">
                    <X size={18} className="text-destructive" />
                  </button>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Past Appointments */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-foreground">Past Sessions</h2>
        {pastAppointments.map((apt) => (
          <motion.div key={apt.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <GlassCard>
              <div className="space-y-3">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{apt.service}</h3>
                  <p className="text-sm text-muted-foreground">{apt.therapist}</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-6">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar size={16} />
                    <span className="text-sm">{apt.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock size={16} />
                    <span className="text-sm">{apt.time}</span>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-secondary/50 border border-border/50">
                  <p className="text-sm text-foreground"><span className="font-medium">Session Notes:</span> {apt.notes}</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
