'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { MessageCircle, Send, AlertCircle } from 'lucide-react'
import GlassCard from '@/components/shared/GlassCard'

const quickPrompts = [
  "I'm feeling anxious",
  'Stress relief techniques',
  'Sleep improvement tips',
  'Breathing exercises',
]

const suggestedResponses = {
  "I'm feeling anxious": "Let's work through this. Try the 5-4-3-2-1 grounding technique: Notice 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, and 1 you can taste. This brings you to the present moment.",
  'Stress relief techniques': 'Here are some effective techniques: progressive muscle relaxation, guided meditation, journaling, physical exercise, and deep breathing. Which one interests you?',
  'Sleep improvement tips': 'For better sleep: maintain a consistent schedule, avoid screens 1 hour before bed, keep your room cool, and try relaxing activities like reading.',
  'Breathing exercises': 'Try the 4-7-8 technique: Breathe in for 4 counts, hold for 7, and exhale for 8. This calms your nervous system naturally.',
}

export default function WellnessAssistantPage() {
  const [messages, setMessages] = useState<Array<{ type: 'user' | 'assistant'; text: string }>>([
    {
      type: 'assistant',
      text: 'Hello! I\'m your wellness support assistant. I\'m here to help with stress relief, relaxation techniques, and emotional support. How can I help you today? (Note: I provide wellness support only, not clinical diagnosis)',
    },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return

    setMessages((prev) => [...prev, { type: 'user', text }])
    setInput('')
    setIsLoading(true)

    // Simulate response
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const response = suggestedResponses[text as keyof typeof suggestedResponses] || 
      'That\'s something I should recommend you discuss with Miss Pooja during your next session. In the meantime, try practicing mindfulness or journaling about your feelings.'

    setMessages((prev) => [...prev, { type: 'assistant', text: response }])
    setIsLoading(false)
  }

  return (
    <motion.div
      className="space-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Wellness Assistant</h1>
        <p className="text-muted-foreground">Get wellness support and relaxation techniques anytime.</p>
      </div>

      {/* Disclaimer */}
      <div className="flex gap-3 p-4 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
        <AlertCircle size={20} className="text-amber-700 dark:text-amber-500 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-amber-900 dark:text-amber-200">
            Wellness Support Only
          </p>
          <p className="text-xs text-amber-800 dark:text-amber-300 mt-1">
            This assistant provides wellness support and general guidance only. It is not a substitute for professional mental health treatment. For clinical concerns, please discuss with Miss Pooja during your session.
          </p>
        </div>
      </div>

      {/* Chat Area */}
      <GlassCard className="flex flex-col h-[600px]">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-4 mb-4">
          {messages.map((message, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                  message.type === 'user'
                    ? 'bg-primary text-white rounded-br-none'
                    : 'bg-muted text-foreground rounded-bl-none'
                }`}
              >
                <p className="text-sm leading-relaxed">{message.text}</p>
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-muted text-foreground px-4 py-3 rounded-lg rounded-bl-none">
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-foreground/50 animate-bounce" />
                  <div className="w-2 h-2 rounded-full bg-foreground/50 animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <div className="w-2 h-2 rounded-full bg-foreground/50 animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Quick Prompts */}
        {messages.length <= 1 && (
          <div className="grid grid-cols-2 gap-2 mb-4">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => handleSendMessage(prompt)}
                className="text-xs p-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary font-medium transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(input)}
            placeholder="Type your message..."
            className="flex-1 px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            disabled={isLoading}
          />
          <button
            onClick={() => handleSendMessage(input)}
            disabled={isLoading || !input.trim()}
            className="glass-button flex items-center gap-2 disabled:opacity-50"
          >
            <Send size={18} />
          </button>
        </div>
      </GlassCard>
    </motion.div>
  )
}
