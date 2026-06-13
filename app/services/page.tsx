'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Brain, TrendingUp, Heart, Briefcase, Users, Baby, Clock, Target, Shield, ArrowRight } from 'lucide-react'
import GlassCard from '@/components/shared/GlassCard'
import Footer from '@/components/layout/Footer'

const services = [
  {
    icon: Brain,
    title: 'Anxiety Counseling',
    shortDesc: 'Manage anxiety with evidence-based techniques',
    fullDesc: 'Overcome anxiety disorders and panic attacks with cognitive-behavioral therapy and mindfulness techniques. Learn practical strategies to manage anxiety triggers and build confidence.',
    benefits: ['Anxiety Reduction', 'Coping Strategies', 'Panic Management', 'Confidence Building'],
    color: 'from-emerald-400 to-teal-500',
  },
  {
    icon: TrendingUp,
    title: 'Stress Management',
    shortDesc: 'Learn practical strategies to reduce stress',
    fullDesc: 'Develop effective stress management techniques tailored to your lifestyle. Learn to identify stressors, build resilience, and create sustainable coping mechanisms.',
    benefits: ['Stress Reduction', 'Resilience Building', 'Work-Life Balance', 'Energy Management'],
    color: 'from-blue-400 to-cyan-500',
  },
  {
    icon: Heart,
    title: 'Relationship Counseling',
    shortDesc: 'Strengthen relationships and improve communication',
    fullDesc: 'Improve communication, resolve conflicts, and deepen connections with your partner or family members. Explore patterns and build healthier relationship dynamics.',
    benefits: ['Better Communication', 'Conflict Resolution', 'Emotional Intimacy', 'Healthy Boundaries'],
    color: 'from-rose-400 to-pink-500',
  },
  {
    icon: Briefcase,
    title: 'Career Guidance',
    shortDesc: 'Navigate career transitions and achieve growth',
    fullDesc: 'Explore career options, overcome professional challenges, and navigate major career transitions with clarity and confidence. Align your work with your values.',
    benefits: ['Career Clarity', 'Transition Support', 'Confidence', 'Goal Achievement'],
    color: 'from-amber-400 to-orange-500',
  },
  {
    icon: Users,
    title: 'Individual Therapy',
    shortDesc: 'Deep therapeutic work for personal growth',
    fullDesc: 'Comprehensive therapy addressing depression, life transitions, self-esteem, and personal growth. Work on understanding yourself better and creating meaningful change.',
    benefits: ['Self-Discovery', 'Emotional Healing', 'Personal Growth', 'Life Purpose'],
    color: 'from-violet-400 to-purple-500',
  },
  {
    icon: Baby,
    title: 'Child Psychology',
    shortDesc: 'Supportive therapy for children\'s emotional needs',
    fullDesc: 'Specialized therapy for children experiencing anxiety, behavioral issues, or adjustment challenges. Create a safe space for emotional expression and healthy development.',
    benefits: ['Emotional Development', 'Behavioral Support', 'School Performance', 'Family Harmony'],
    color: 'from-sky-400 to-blue-500',
  },
]

const features = [
  {
    icon: Shield,
    title: 'Confidentiality Guaranteed',
    description: 'Your privacy is sacred. All sessions are completely confidential.',
  },
  {
    icon: Clock,
    title: 'Flexible Scheduling',
    description: 'Online and offline sessions available to fit your lifestyle.',
  },
  {
    icon: Target,
    title: 'Personalized Approach',
    description: 'Customized treatment plans tailored to your unique needs.',
  },
]

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border/50">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.h1
            className="wellness-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Services Tailored to Your Needs
          </motion.h1>
          <motion.p
            className="wellness-subheading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Evidence-based therapy addressing various aspects of emotional wellness and personal growth.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <GlassCard className="h-full flex flex-col hover:shadow-2xl">
                    <div className="space-y-4 flex-1">
                      <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${service.color} text-white`}>
                        <Icon size={28} />
                      </div>
                      <h3 className="text-2xl font-semibold text-foreground">{service.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{service.fullDesc}</p>
                      
                      <div className="pt-4">
                        <h4 className="font-semibold text-foreground mb-3">Key Benefits:</h4>
                        <ul className="space-y-2">
                          {service.benefits.map((benefit) => (
                            <li key={benefit} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <Link
                      href="/appointment-booking"
                      className="inline-flex items-center text-primary font-medium hover:text-primary/80 transition-colors gap-1 pt-6"
                    >
                      Book Now
                      <ArrowRight size={16} />
                    </Link>
                  </GlassCard>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/50">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="wellness-heading text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Why Choose This Therapy Practice
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <GlassCard className="text-center">
                    <div className="space-y-4">
                      <div className="flex justify-center">
                        <div className="p-4 rounded-full bg-primary/10">
                          <Icon size={32} className="text-primary" />
                        </div>
                      </div>
                      <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </div>
                  </GlassCard>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Session Details Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="text-center mb-12">
              <h2 className="wellness-heading mb-4">Session Details</h2>
              <p className="wellness-subheading">Everything you need to know about therapy sessions</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <GlassCard>
                <h3 className="text-xl font-semibold text-foreground mb-4">Duration</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Individual sessions are typically 45-50 minutes long. This allows sufficient time for meaningful therapeutic work while respecting your schedule.
                </p>
              </GlassCard>

              <GlassCard>
                <h3 className="text-xl font-semibold text-foreground mb-4">Frequency</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Most clients benefit from weekly sessions initially. We&apos;ll discuss the ideal frequency based on your needs and goals.
                </p>
              </GlassCard>

              <GlassCard>
                <h3 className="text-xl font-semibold text-foreground mb-4">Online Sessions</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Video sessions via secure platforms offer convenience while maintaining the same therapeutic quality as in-person meetings.
                </p>
              </GlassCard>

              <GlassCard>
                <h3 className="text-xl font-semibold text-foreground mb-4">In-Person Sessions</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Face-to-face therapy in a comfortable, private office setting creates deeper connection and is preferred by many clients.
                </p>
              </GlassCard>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-border/50">
        <motion.div
          className="max-w-4xl mx-auto text-center space-y-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="wellness-heading">Ready to Take the Next Step?</h2>
          <p className="wellness-subheading">
            Choose the service that resonates with you and begin your journey towards healing and growth.
          </p>
          <Link
            href="/appointment-booking"
            className="glass-button inline-flex items-center gap-2 text-lg"
          >
            Schedule Your Session
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </section>

      <Footer />
    </main>
  )
}
