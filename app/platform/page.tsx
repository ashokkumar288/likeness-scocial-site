'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Link from 'next/link'

const capabilities = [
  {
    icon: '⚡',
    title: 'Athlete Empowerment',
    description: 'Seamless profile integration and deal curation tools.',
    features: [
      'Custom athlete profiles',
      'Deal management dashboard',
      'Revenue tracking in real-time',
      'Social media integration'
    ],
    color: 'from-neon-blue to-cyan-400'
  },
  {
    icon: '🛒',
    title: 'Commerce Engine',
    description: 'Limited-time offers, secure transactions, inventory control.',
    features: [
      'Flash sale mechanics',
      'Secure payment processing',
      'Inventory management',
      'Dynamic pricing tools'
    ],
    color: 'from-neon-purple to-purple-400'
  },
  {
    icon: '📢',
    title: 'Marketing Amplification',
    description: 'Targeted promotions to engaged fan bases.',
    features: [
      'Email campaign automation',
      'Social media scheduling',
      'Fan segmentation',
      'A/B testing tools'
    ],
    color: 'from-neon-pink to-rose-400'
  },
  {
    icon: '🤝',
    title: 'Sponsor Connections',
    description: 'Blend corporate giants with local businesses.',
    features: [
      'Sponsor marketplace',
      'Deal proposal system',
      'Contract management',
      'ROI tracking'
    ],
    color: 'from-orange-500 to-yellow-400'
  },
  {
    icon: '📊',
    title: 'Analytics Dashboard',
    description: 'Real-time insights for athletes and collectives.',
    features: [
      'Revenue analytics',
      'Engagement metrics',
      'Performance reports',
      'Predictive insights'
    ],
    color: 'from-green-400 to-emerald-500'
  },
  {
    icon: '✓',
    title: 'Full Compliance & Fulfillment',
    description: 'End-to-end operations you can trust.',
    features: [
      '100% NIL compliant',
      'Automated fulfillment',
      'Legal documentation',
      'Audit trail system'
    ],
    color: 'from-blue-500 to-indigo-500'
  }
]

export default function Platform() {
  const [activeCard, setActiveCard] = useState<number | null>(null)

  return (
    <main className="pt-20 overflow-hidden">
      {/* Hero Section */}
      <section className="min-h-[60vh] relative flex items-center justify-center">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 left-20 w-72 h-72 bg-neon-purple/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-neon-blue/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto px-6 text-center relative z-10"
        >
          <div className="inline-block px-6 py-3 glass rounded-full mb-8">
            <span className="text-neon-blue font-semibold">🚀 Complete NIL Commerce Ecosystem</span>
          </div>

          <h1 className="text-6xl lg:text-8xl font-bold mb-8">
            Platform
            <span className="text-gradient block mt-2">Capabilities</span>
          </h1>

          <p className="text-2xl text-gray-300 max-w-3xl mx-auto">
            Everything you need to operate exclusive athlete deals—operated by experts, powered by innovation.
          </p>
        </motion.div>
      </section>

      {/* Interactive Capabilities Grid */}
      <section className="py-32 bg-gradient-to-b from-deep-navy to-space-gray">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold mb-6">
              A Complete
              <span className="text-gradient-alt block mb-2">NIL Commerce Ecosystem</span>
              Operated by Experts
            </h2>
            <p className="text-xl text-gray-400">Click each card to explore features</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {capabilities.map((capability, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setActiveCard(activeCard === i ? null : i)}
                className={`glass-strong rounded-3xl p-8 cursor-pointer transition-all duration-500 hover-lift ${activeCard === i ? 'ring-2 ring-neon-blue scale-105' : ''
                  }`}
              >
                {/* Icon with Gradient Background */}
                <div className={`w-20 h-20 bg-gradient-to-br ${capability.color} rounded-2xl flex items-center justify-center text-4xl mb-6 mx-auto`}>
                  {capability.icon}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold mb-4 text-center">
                  {capability.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-center mb-6">
                  {capability.description}
                </p>

                {/* Expandable Features */}
                <motion.div
                  initial={false}
                  animate={{
                    height: activeCard === i ? 'auto' : 0,
                    opacity: activeCard === i ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="pt-6 border-t border-white/10 space-y-3">
                    {capability.features.map((feature, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-center space-x-3"
                      >
                        <span className="text-neon-blue">→</span>
                        <span className="text-sm text-gray-300">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Click Indicator */}
                <div className="text-center mt-6">
                  <span className="text-xs text-gray-500">
                    {activeCard === i ? 'Click to collapse' : 'Click to expand'}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - Timeline Style */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/4 right-10 w-80 h-80 bg-neon-pink/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold text-center mb-20"
          >
            How It <span className="text-gradient">Works</span>
          </motion.h2>

          <div className="space-y-16">
            {[
              {
                step: '01',
                title: 'Onboard Your Athletes',
                description: 'Quick setup with guided profile creation. Athletes connected in minutes.',
                highlight: 'Under 5 minutes setup time'
              },
              {
                step: '02',
                title: 'Launch Exclusive Deals',
                description: 'Create flash sales, limited editions, and VIP experiences with our intuitive tools.',
                highlight: 'AI-powered deal optimization'
              },
              {
                step: '03',
                title: 'Amplify & Engage',
                description: 'Automated marketing campaigns reach thousands of fans across all channels.',
                highlight: '10x engagement vs traditional NIL'
              },
              {
                step: '04',
                title: 'Revenue Flows Automatically',
                description: 'Secure payments, automatic splits, instant payouts. Full transparency.',
                highlight: 'Real-time revenue tracking'
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`flex items-center gap-8 ${i % 2 === 0 ? '' : 'flex-row-reverse'}`}
              >
                {/* Step Number */}
                <div className="flex-shrink-0">
                  <div className="w-32 h-32 bg-gradient-to-br from-neon-blue via-neon-purple to-neon-pink rounded-3xl flex items-center justify-center">
                    <span className="text-5xl font-bold">{item.step}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="glass-strong rounded-2xl p-8 flex-1 hover-lift">
                  <h3 className="text-3xl font-bold mb-4">{item.title}</h3>
                  <p className="text-gray-400 text-lg mb-4">{item.description}</p>
                  <div className="inline-block px-4 py-2 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 rounded-full">
                    <span className="text-sm text-neon-blue">✨ {item.highlight}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Stack Showcase */}
      <section className="py-32 bg-gradient-to-b from-space-gray to-deep-navy">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold mb-6">
              Built with
              <span className="text-gradient block mt-2">Enterprise-Grade Technology</span>
            </h2>
            <p className="text-xl text-gray-400">Secure, scalable, and lightning-fast</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🔒',
                title: 'Security First',
                points: ['Bank-level encryption', 'SOC 2 compliant', 'GDPR ready']
              },
              {
                icon: '⚡',
                title: 'Lightning Performance',
                points: ['99.9% uptime', 'CDN powered', 'Sub-second loading']
              },
              {
                icon: '📱',
                title: 'Mobile Optimized',
                points: ['Native app feel', 'Touch optimized', 'Works offline']
              }
            ].map((tech, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="glass-strong rounded-3xl p-8 text-center hover-lift neon-box"
              >
                <div className="text-6xl mb-6">{tech.icon}</div>
                <h3 className="text-2xl font-bold mb-6">{tech.title}</h3>
                <ul className="space-y-3">
                  {tech.points.map((point, idx) => (
                    <li key={idx} className="text-gray-400">
                      ✓ {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-neon-pink/20 via-neon-purple/20 to-neon-blue/20"></div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto px-6 text-center relative z-10"
        >
          <h2 className="text-6xl font-bold mb-8">
            See It in <span className="text-gradient">Action</span>
          </h2>
          <p className="text-2xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Schedule a personalized demo and discover how we can transform your NIL program.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="https://calendly.com/your-link"
              className="px-10 py-5 bg-gradient-to-r from-neon-pink to-neon-purple rounded-full font-bold text-xl hover:shadow-2xl hover:shadow-neon-pink/50 transition-all hover:scale-105"
            >
              Schedule Demo
            </a>
            <Link
              href="/"
              className="px-10 py-5 glass rounded-full font-bold text-xl hover-lift"
            >
              Back to Home
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-space-gray py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <p className="text-xl font-bold">
                <span className="text-gradient">Likeness</span> Social
              </p>
              <p className="text-sm text-gray-400 mt-2">The NIL Commerce Platform</p>
            </div>

            <div className="flex space-x-8">
              <Link href="/" className="text-gray-400 hover:text-neon-blue transition-colors">
                Home
              </Link>
              <Link href="/platform" className="text-gray-400 hover:text-neon-blue transition-colors">
                Platform
              </Link>
              <a href="#contact" className="text-gray-400 hover:text-neon-blue transition-colors">
                Contact
              </a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-white/10 text-center text-gray-400 text-sm">
            <p>&copy; 2025 Likeness Social – Empowering the Next Era of College Athletics</p>
          </div>
        </div>
      </footer>
    </main>
  )
}

