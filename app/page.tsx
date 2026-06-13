'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Heart, Brain, Users, Briefcase, Baby, TrendingUp, Star, ArrowRight } from 'lucide-react'
import GlassCard from '@/components/shared/GlassCard'
import Footer from '@/components/layout/Footer'

const services = [
  {
    icon: Brain,
    title: 'Anxiety Counseling',
    description: 'Manage anxiety with evidence-based techniques and compassionate support.',
    color: 'from-emerald-400 to-teal-500',
  },
  {
    icon: TrendingUp,
    title: 'Stress Management',
    description: 'Learn practical strategies to reduce stress and build resilience.',
    color: 'from-blue-400 to-cyan-500',
  },
  {
    icon: Heart,
    title: 'Relationship Counseling',
    description: 'Strengthen relationships and improve communication with loved ones.',
    color: 'from-rose-400 to-pink-500',
  },
  {
    icon: Briefcase,
    title: 'Career Guidance',
    description: 'Navigate career transitions and achieve professional growth.',
    color: 'from-amber-400 to-orange-500',
  },
  {
    icon: Users,
    title: 'Individual Therapy',
    description: 'Deep therapeutic work for personal growth and healing.',
    color: 'from-violet-400 to-purple-500',
  },
  {
    icon: Baby,
    title: 'Child Psychology',
    description: 'Supportive therapy for children&apos;s emotional and developmental needs.',
    color: 'from-sky-400 to-blue-500',
  },
]

const testimonials = [
  {
    name: 'Rajesh K.',
    text: 'Miss Pooja helped me overcome anxiety in just a few sessions. Her approach is warm and non-judgmental.',
    rating: 5,
  },
  {
    name: 'Priya M.',
    text: 'The best therapy experience I&apos;ve had. Professional, compassionate, and truly transformative.',
    rating: 5,
  },
  {
    name: 'Arjun S.',
    text: 'Highly recommend for anyone looking for genuine therapy support.',
    rating: 5,
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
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

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20 pb-32">
        {/* Animated Background Blobs */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute -top-40 -left-40 w-80 h-80 bg-primary/20 rounded-full blur-3xl"
            animate={{
              x: [0, 100, 0],
              y: [0, 50, 0],
            }}
            transition={{ duration: 20, repeat: Infinity }}
          />
          <motion.div
            className="absolute -bottom-40 -right-40 w-80 h-80 bg-accent/20 rounded-full blur-3xl"
            animate={{
              x: [0, -100, 0],
              y: [0, -50, 0],
            }}
            transition={{ duration: 25, repeat: Infinity }}
          />
        </div>

        {/* Content */}
        <motion.div
          className="relative max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-primary/10 border border-primary/30"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <Heart size={16} className="text-primary mr-2" />
            <span className="text-sm font-medium text-primary">Welcome to Art of Saving Mind</span>
          </motion.div>

          <motion.h1
            className="wellness-heading leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Your Mind Deserves a{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Safe Space
            </span>
          </motion.h1>

          <motion.p
            className="wellness-subheading max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Compassionate, confidential therapy with Miss Pooja Sunil Ghadge, M.A. Clinical Psychology. Your journey to healing and growth starts here.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Link
              href="/appointment-booking"
              className="glass-button inline-flex items-center gap-2"
            >
              Book Your Session
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/about"
              className="glass-button-outline"
            >
              Learn More
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="wellness-heading mb-4">Services Tailored to Your Needs</h2>
            <p className="wellness-subheading max-w-2xl mx-auto">
              Specialized therapy services designed to support your emotional well-being and personal growth.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div key={index} variants={itemVariants}>
                  <GlassCard>
                    <div className="space-y-4">
                      <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${service.color} text-white`}>
                        <Icon size={24} />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground">{service.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                      <Link
                        href="/services"
                        className="inline-flex items-center text-primary font-medium hover:text-primary/80 transition-colors gap-1 pt-2"
                      >
                        Learn More
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </GlassCard>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="wellness-heading mb-4">Trusted by Many</h2>
            <p className="wellness-subheading max-w-2xl mx-auto">
              Real experiences from patients who have found healing and growth.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div key={index} variants={itemVariants}>
                <GlassCard>
                  <div className="space-y-4">
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} size={16} className="fill-accent text-accent" />
                      ))}
                    </div>
                    <p className="text-foreground leading-relaxed italic">&quot;{testimonial.text}&quot;</p>
                    <p className="text-sm font-semibold text-primary pt-2">— {testimonial.name}</p>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-4xl mx-auto text-center space-y-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="wellness-heading">Ready to Start Your Journey?</h2>
          <p className="wellness-subheading">
            Take the first step towards emotional wellness and personal growth. Your healing journey begins with a single session.
          </p>
          <Link
            href="/appointment-booking"
            className="glass-button inline-flex items-center gap-2 text-lg"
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
