'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'
import { Calendar, Clock, MapPin, Video, User, Mail, Phone, CheckCircle, ArrowRight, Heart } from 'lucide-react'
import GlassCard from '@/components/shared/GlassCard'
import Footer from '@/components/layout/Footer'
import { toast } from 'sonner'
import { format, addDays, isBefore, startOfToday } from 'date-fns'

const services = [
  'Anxiety Counseling',
  'Stress Management',
  'Relationship Counseling',
  'Career Guidance',
  'Individual Therapy',
  'Child Psychology',
]

const timeSlots = [
  '09:00 AM',
  '10:00 AM',
  '11:00 AM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
  '05:00 PM',
]

export default function AppointmentBookingPage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    service: '',
    date: '',
    time: '',
    sessionType: 'online',
    name: '',
    email: '',
    phone: '',
    notes: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleNext = () => {
    if (step === 1 && !formData.service) {
      toast.error('Please select a service.')
      return
    }
    if (step === 2 && (!formData.date || !formData.time)) {
      toast.error('Please select date and time.')
      return
    }
    if (step === 3 && (!formData.name || !formData.email || !formData.phone)) {
      toast.error('Please fill in all required fields.')
      return
    }
    if (step < 4) setStep(step + 1)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    toast.success('Appointment booked successfully! We will send you a confirmation email.')
    setTimeout(() => {
      window.location.href = '/auth/login?redirect=dashboard'
    }, 1500)
  }

  // Generate next 30 days
  const today = startOfToday()
  const availableDates = Array.from({ length: 30 }, (_, i) => addDays(today, i + 1)).filter(
    (date) => date.getDay() !== 0 && date.getDay() !== 6
  ) // Exclude weekends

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
            Book Your Session
          </motion.h1>
          <motion.p
            className="wellness-subheading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Take the first step towards healing and growth. Select a service that resonates with you.
          </motion.p>
        </div>
      </section>

      {/* Progress Indicator */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <motion.div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                    step >= s
                      ? 'bg-primary text-white'
                      : 'bg-muted text-muted-foreground'
                  }`}
                  initial={false}
                  animate={{ scale: step === s ? 1.1 : 1 }}
                >
                  {s}
                </motion.div>
                {s < 4 && (
                  <div
                    className={`flex-1 h-1 mx-2 transition-all ${
                      step > s ? 'bg-primary' : 'bg-muted'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs sm:text-sm font-medium text-muted-foreground">
            <span>Service</span>
            <span>Date & Time</span>
            <span>Details</span>
            <span>Confirm</span>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit}>
            {/* Step 1: Service Selection */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-semibold text-foreground mb-6">Select Your Service</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {services.map((service) => (
                    <motion.button
                      key={service}
                      type="button"
                      onClick={() => setFormData({ ...formData, service })}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`p-4 rounded-xl border-2 transition-all text-left ${
                        formData.service === service
                          ? 'border-primary bg-primary/10'
                          : 'border-border hover:border-primary/50 bg-background'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-foreground">{service}</span>
                        {formData.service === service && <CheckCircle size={20} className="text-primary" />}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 2: Date & Time Selection */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-semibold text-foreground mb-6">Choose Date & Time</h2>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-4">Preferred Date</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {availableDates.slice(0, 12).map((date) => (
                      <button
                        key={date.toISOString()}
                        type="button"
                        onClick={() => setFormData({ ...formData, date: format(date, 'yyyy-MM-dd') })}
                        className={`p-3 rounded-lg border-2 transition-all ${
                          formData.date === format(date, 'yyyy-MM-dd')
                            ? 'border-primary bg-primary/10'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <div className="font-medium text-sm">{format(date, 'EEE')}</div>
                        <div className="text-xs text-muted-foreground">{format(date, 'MMM d')}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-4">Preferred Time</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setFormData({ ...formData, time })}
                        className={`p-3 rounded-lg border-2 transition-all ${
                          formData.time === time
                            ? 'border-primary bg-primary/10'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <Clock size={16} className="mx-auto mb-1" />
                        <div className="text-sm font-medium">{time}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: Session Details */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-semibold text-foreground mb-6">Session Details & Personal Info</h2>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-4">Session Type</label>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { value: 'online', label: 'Online Video Call', icon: Video },
                      { value: 'offline', label: 'In-Person Meeting', icon: MapPin },
                    ].map(({ value, label, icon: Icon }) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setFormData({ ...formData, sessionType: value })}
                        className={`p-4 rounded-xl border-2 transition-all ${
                          formData.sessionType === value
                            ? 'border-primary bg-primary/10'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <Icon size={24} className="mx-auto mb-2" />
                        <div className="font-medium text-sm">{label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Any Additional Notes? (Optional)
                    </label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                      rows={3}
                      placeholder="Share anything that would help us prepare for your session..."
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 4: Confirmation */}
            {step === 4 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <div className="text-center mb-8">
                  <CheckCircle size={64} className="mx-auto text-primary mb-4" />
                  <h2 className="text-2xl font-semibold text-foreground mb-2">Review Your Booking</h2>
                  <p className="text-muted-foreground">Please verify all details before confirming.</p>
                </div>

                <div className="space-y-4">
                  <GlassCard>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Service</p>
                        <p className="font-semibold text-foreground">{formData.service}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Session Type</p>
                        <p className="font-semibold text-foreground capitalize">
                          {formData.sessionType === 'online' ? 'Online' : 'In-Person'}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Date</p>
                        <p className="font-semibold text-foreground">{formData.date}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Time</p>
                        <p className="font-semibold text-foreground">{formData.time}</p>
                      </div>
                    </div>
                  </GlassCard>

                  <GlassCard>
                    <div className="space-y-3">
                      <p className="text-sm text-muted-foreground">Name: <span className="text-foreground font-medium">{formData.name}</span></p>
                      <p className="text-sm text-muted-foreground">Email: <span className="text-foreground font-medium">{formData.email}</span></p>
                      <p className="text-sm text-muted-foreground">Phone: <span className="text-foreground font-medium">{formData.phone}</span></p>
                    </div>
                  </GlassCard>
                </div>
              </motion.div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-4 mt-8">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="glass-button-outline flex-1"
                >
                  Previous
                </button>
              )}
              {step < 4 && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="glass-button flex-1 flex items-center justify-center gap-2"
                >
                  Next <ArrowRight size={18} />
                </button>
              )}
              {step === 4 && (
                <button
                  type="submit"
                  className="glass-button flex-1 flex items-center justify-center gap-2"
                >
                  Confirm Booking <CheckCircle size={18} />
                </button>
              )}
            </div>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  )
}
