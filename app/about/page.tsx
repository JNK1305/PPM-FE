'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Award, Heart, Users, Lightbulb, ArrowRight, CheckCircle } from 'lucide-react'
import GlassCard from '@/components/shared/GlassCard'
import Footer from '@/components/layout/Footer'

const qualifications = [
  { year: '2020', title: 'M.A. Clinical Psychology', description: 'Advanced degree in clinical psychology with specialization in anxiety and relationship therapy.' },
  { year: '2018', title: 'B.A. Psychology', description: 'Foundation in psychological theories, research methods, and human behavior.' },
  { year: '2021', title: 'Certification in Cognitive Behavioral Therapy', description: 'Specialized training in CBT techniques for anxiety and depression.' },
  { year: '2022', title: 'Advanced Training in Family Therapy', description: 'In-depth study of family systems and relationship counseling approaches.' },
]

const values = [
  {
    icon: Heart,
    title: 'Empathy',
    description: 'Deep understanding and compassion for every client\'s unique journey.',
  },
  {
    icon: Users,
    title: 'Trust',
    description: 'Creating a safe, confidential space where you can be fully yourself.',
  },
  {
    icon: Lightbulb,
    title: 'Growth',
    description: 'Empowering you to discover your potential and transform your life.',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'Providing evidence-based therapy with continuous professional development.',
  },
]

export default function AboutPage() {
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
            Meet Miss Pooja Sunil Ghadge
          </motion.h1>
          <motion.p
            className="wellness-subheading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            M.A. Clinical Psychology | Compassionate Therapist | Your Guide to Healing and Growth
          </motion.p>
        </div>
      </section>

      {/* Professional Profile */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden"
            >
              <div className="w-full aspect-square bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center rounded-2xl">
                <div className="text-center space-y-4">
                  <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-5xl font-bold">
                    P
                  </div>
                  <p className="text-lg font-semibold text-foreground">Miss Pooja Sunil Ghadge</p>
                  <p className="text-primary font-medium">M.A. Clinical Psychology</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-3xl font-semibold text-foreground mb-4">Professional Background</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  With a Master's degree in Clinical Psychology, I have dedicated my career to helping individuals, couples, and families navigate life's challenges with compassion and evidence-based therapeutic approaches.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  My approach combines cognitive-behavioral techniques, systemic therapy, and mindfulness-based interventions to create personalized treatment plans that support lasting change and emotional well-being.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold text-foreground">Core Specializations:</h3>
                {['Anxiety & Panic Disorders', 'Depression & Mood Management', 'Relationship & Family Therapy', 'Career & Life Transitions'].map((spec) => (
                  <div key={spec} className="flex items-center gap-3">
                    <CheckCircle size={20} className="text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{spec}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/50">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="wellness-heading mb-4">My Philosophy</h2>
            <div className="glass-card inline-block">
              <blockquote className="text-xl font-medium text-foreground italic leading-relaxed max-w-2xl">
                &quot;Every person possesses the wisdom and strength to heal. My role is to create a safe, non-judgmental space where you can access that inner wisdom and transform your life. Therapy is not about fixing what's broken—it's about discovering what's always been whole within you.&quot;
              </blockquote>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            className="wellness-heading text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Professional Journey
          </motion.h2>

          <div className="space-y-8">
            {qualifications.map((qual, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className={`flex gap-6 ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}
              >
                <div className="flex-shrink-0 w-24">
                  <div className="text-2xl font-bold text-primary">{qual.year}</div>
                </div>
                <GlassCard className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-2">{qual.title}</h3>
                  <p className="text-muted-foreground">{qual.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="wellness-heading text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Core Values
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <GlassCard>
                    <div className="space-y-4 text-center">
                      <div className="flex justify-center">
                        <div className="p-3 rounded-lg bg-primary/10">
                          <Icon size={32} className="text-primary" />
                        </div>
                      </div>
                      <h3 className="text-lg font-semibold text-foreground">{value.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
                    </div>
                  </GlassCard>
                </motion.div>
              )
            })}
          </div>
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
          <h2 className="wellness-heading">Begin Your Therapeutic Journey</h2>
          <p className="wellness-subheading">
            I&apos;m here to support you every step of the way. Let&apos;s work together towards meaningful change.
          </p>
          <Link
            href="/appointment-booking"
            className="glass-button inline-flex items-center gap-2"
          >
            Book Your First Session
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </section>

      <Footer />
    </main>
  )
}
