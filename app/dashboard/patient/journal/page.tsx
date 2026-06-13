'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { BookOpen, Plus, Trash2, Edit2, Heart } from 'lucide-react'
import GlassCard from '@/components/shared/GlassCard'
import { toast } from 'sonner'

const journalEntries = [
  {
    id: 1,
    type: 'gratitude',
    title: 'Grateful Today',
    content: 'I am grateful for my supportive family, good health, and the therapy sessions helping me grow.',
    date: '2024-03-20',
    createdAt: new Date('2024-03-20'),
  },
  {
    id: 2,
    type: 'reflection',
    title: 'Overcoming My Fears',
    content: 'Today I realized that my anxiety often makes things seem worse than they are. I practiced breathing exercises and felt calmer.',
    date: '2024-03-19',
    createdAt: new Date('2024-03-19'),
  },
  {
    id: 3,
    type: 'daily',
    title: 'Today\'s Thoughts',
    content: 'Had a productive day. Completed my tasks and took time for self-care. Feeling more confident.',
    date: '2024-03-18',
    createdAt: new Date('2024-03-18'),
  },
]

export default function JournalPage() {
  const [entries, setEntries] = useState(journalEntries)
  const [selectedTab, setSelectedTab] = useState<'all' | 'gratitude' | 'reflection' | 'daily'>('all')
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    type: 'daily',
    title: '',
    content: '',
  })

  const filteredEntries = selectedTab === 'all' ? entries : entries.filter((e) => e.type === selectedTab)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title || !formData.content) {
      toast.error('Please fill in all fields.')
      return
    }

    const newEntry = {
      id: entries.length + 1,
      type: formData.type as any,
      title: formData.title,
      content: formData.content,
      date: new Date().toISOString().split('T')[0],
      createdAt: new Date(),
    }

    setEntries([newEntry, ...entries])
    toast.success('Entry saved successfully!')
    setFormData({ type: 'daily', title: '', content: '' })
    setShowForm(false)
  }

  const handleDelete = (id: number) => {
    setEntries(entries.filter((e) => e.id !== id))
    toast.success('Entry deleted.')
  }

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
          <h1 className="text-3xl font-bold text-foreground mb-2">My Journal</h1>
          <p className="text-muted-foreground">Express yourself and track your emotional journey.</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="glass-button flex items-center gap-2"
        >
          <Plus size={20} />
          New Entry
        </button>
      </div>

      {/* New Entry Form */}
      {showForm && (
        <GlassCard>
          <form onSubmit={handleSubmit} className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">Create New Entry</h2>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Entry Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="daily">Daily Notes</option>
                <option value="gratitude">Gratitude Journal</option>
                <option value="reflection">Reflection</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Give your entry a title..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Content</label>
              <textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                rows={5}
                placeholder="Write your thoughts and feelings..."
              />
            </div>

            <div className="flex gap-3">
              <button type="submit" className="glass-button flex-1">
                Save Entry
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="glass-button-outline flex-1"
              >
                Cancel
              </button>
            </div>
          </form>
        </GlassCard>
      )}

      {/* Filter Tabs */}
      <div className="flex gap-2 border-b border-border/50">
        {['all', 'gratitude', 'reflection', 'daily'].map((tab) => (
          <button
            key={tab}
            onClick={() => setSelectedTab(tab as any)}
            className={`px-4 py-2 font-medium transition-all border-b-2 ${
              selectedTab === tab
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Entries List */}
      <div className="space-y-4">
        {filteredEntries.length === 0 ? (
          <div className="text-center py-12">
            <BookOpen size={48} className="mx-auto text-muted-foreground/50 mb-4" />
            <p className="text-muted-foreground">No entries yet. Start writing to begin your journal!</p>
          </div>
        ) : (
          filteredEntries.map((entry) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <GlassCard>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Heart size={16} className="text-primary" />
                      <span className="text-xs font-medium px-2 py-1 rounded-full bg-secondary text-foreground capitalize">
                        {entry.type}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">{entry.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      {entry.createdAt.toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                      <Edit2 size={16} className="text-muted-foreground hover:text-foreground" />
                    </button>
                    <button
                      onClick={() => handleDelete(entry.id)}
                      className="p-2 hover:bg-destructive/10 rounded-lg transition-colors"
                    >
                      <Trash2 size={16} className="text-muted-foreground hover:text-destructive" />
                    </button>
                  </div>
                </div>
                <p className="text-foreground leading-relaxed">{entry.content}</p>
              </GlassCard>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  )
}
