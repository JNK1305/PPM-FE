import { ReactNode } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

export default function GlassCard({ children, className = '', hover = true }: GlassCardProps) {
  return (
    <div
      className={`glass-card p-6 ${
        hover ? 'hover:shadow-xl transition-all duration-300 hover:scale-105' : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}
