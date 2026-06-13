'use client'

import { motion } from 'framer-motion'
import { Download, FileText, BookOpen, CheckCircle } from 'lucide-react'
import GlassCard from '@/components/shared/GlassCard'

const resources = [
  { id: 1, title: 'Anxiety Management Guide', type: 'guide', size: '2.4 MB' },
  { id: 2, title: 'Meditation Practices', type: 'guide', size: '1.8 MB' },
  { id: 3, title: 'Sleep Improvement Worksheet', type: 'worksheet', size: '0.9 MB' },
  { id: 4, title: 'CBT Techniques Handbook', type: 'guide', size: '3.2 MB' },
  { id: 5, title: 'Stress Reduction Exercises', type: 'worksheet', size: '1.2 MB' },
  { id: 6, title: 'Emotional Regulation Toolkit', type: 'guide', size: '2.7 MB' },
]

export default function ResourcesPage() {
  return (
    <motion.div className="space-y-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Resources & Downloads</h1>
        <p className="text-muted-foreground">Access guides, worksheets, and therapeutic materials.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {resources.map((resource) => (
          <motion.div key={resource.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <GlassCard className="flex items-start justify-between">
              <div className="flex items-start gap-4 flex-1">
                <div className="p-3 rounded-lg bg-primary/10">
                  {resource.type === 'guide' ? (
                    <BookOpen size={20} className="text-primary" />
                  ) : (
                    <FileText size={20} className="text-primary" />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{resource.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{resource.size}</p>
                </div>
              </div>
              <button className="p-2 hover:bg-primary/10 rounded-lg transition-colors">
                <Download size={18} className="text-primary" />
              </button>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
