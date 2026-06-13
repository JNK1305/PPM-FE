'use client'

import { motion } from 'framer-motion'
import { History, Calendar, Clock, FileText } from 'lucide-react'
import GlassCard from '@/components/shared/GlassCard'

const sessions = [
  {
    id: 1,
    service: 'Individual Therapy',
    date: 'Mar 15, 2024',
    time: '2:00 PM',
    duration: '50 min',
    notes: 'Discussed breathing techniques and progress on coping strategies.',
  },
  {
    id: 2,
    service: 'Stress Management',
    date: 'Mar 8, 2024',
    time: '3:30 PM',
    duration: '50 min',
    notes: 'Learned progressive muscle relaxation and stress identification.',
  },
  {
    id: 3,
    service: 'Anxiety Counseling',
    date: 'Mar 1, 2024',
    time: '2:00 PM',
    duration: '50 min',
    notes: 'Explored anxiety triggers and developed coping mechanisms.',
  },
  {
    id: 4,
    service: 'Individual Therapy',
    date: 'Feb 22, 2024',
    time: '3:30 PM',
    duration: '50 min',
    notes: 'Explored childhood patterns affecting current relationships.',
  },
]

export default function SessionHistoryPage() {
  return (
    <motion.div className="space-y-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Session History</h1>
        <p className="text-muted-foreground">Review your past therapy sessions.</p>
      </div>

      <div className="space-y-4">
        {sessions.map((session) => (
          <motion.div key={session.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <GlassCard>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{session.service}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{session.date}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 mb-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Clock size={16} />
                  {session.time}
                </span>
                <span className="flex items-center gap-2">
                  <History size={16} />
                  {session.duration}
                </span>
              </div>

              <div className="p-3 rounded-lg bg-secondary/50 border border-border/50">
                <p className="text-sm text-foreground flex items-start gap-2">
                  <FileText size={16} className="flex-shrink-0 mt-0.5" />
                  <span><span className="font-medium">Session Notes:</span> {session.notes}</span>
                </p>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
