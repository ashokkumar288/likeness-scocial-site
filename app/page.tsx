'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'
import ContactModal from '@/components/ContactModal'

export default function Home() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)

  return (
    <main className="overflow-hidden">
      {/* Hero Section - Asymmetric Design */}
      <section className="min-h-screen relative flex items-center pt-20">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-96 h-96 bg-neon-blue/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 left-10 w-80 h-80 bg-neon-purple/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-neon-pink/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-4 py-2 glass rounded-full mb-6">
              <span className="text-neon-blue text-sm font-semibold">🚀 Powering the $2.75B NIL Market</span>
            </div>

            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              The Leading
              <span className="text-gradient block mt-2">NIL Commerce Platform</span>
              for College Athletes & Collectives
            </h1>

            <p className="text-xl text-gray-300 mb-8 max-w-xl">
              Empower your athletes to launch exclusive, revenue-
              generating deals. We operate the full platform—so you focus
              on winning.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setIsContactModalOpen(true)}
                className="px-8 py-4 bg-gradient-to-r from-neon-pink to-neon-purple rounded-full font-semibold text-lg hover:shadow-xl hover:shadow-neon-pink/50 transition-all hover:scale-105"
              >
                {/* Book a Platform Demo */}
                Contact Us
              </button>
              <Link
                href="/platform"
                className="px-8 py-4 glass rounded-full font-semibold text-lg hover-lift"
              >
                Explore Capabilities →
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="mt-12 flex flex-wrap gap-4">
              <div className="glass px-4 py-2 rounded-full text-sm">
                ✓ 100% NIL Compliant
              </div>
              <div className="glass px-4 py-2 rounded-full text-sm">
                ✓ Powering Deals in the $2.75B Market
              </div>
              <div className="glass px-4 py-2 rounded-full text-sm">
                ✓ Trusted by Forward-Thinking Collectives
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="glass-strong neon-box rounded-3xl p-8 space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-neon-blue to-neon-purple rounded-2xl flex items-center justify-center text-2xl">
                  🏈
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Football</h3>
                  <p className="text-gray-400 text-sm">Star quarterbacks, top recruits</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-neon-purple to-neon-pink rounded-2xl flex items-center justify-center text-2xl">
                  🏀
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Basketball</h3>
                  <p className="text-gray-400 text-sm">Court legends in the making</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-neon-pink to-orange-500 rounded-2xl flex items-center justify-center text-2xl">
                  ⚾
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Baseball</h3>
                  <p className="text-gray-400 text-sm">Diamond standouts</p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <p className="text-sm text-gray-400">Scale across all sports with one platform</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem/Solution Section - Diagonal Split */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-space-gray to-deep-navy skew-y-3 transform origin-top-left"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl lg:text-6xl font-bold text-center mb-20"
          >
            Why Traditional NIL
            <span className="text-gradient-alt block mt-2">Falls Short</span>
          </motion.h2>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Problems */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-strong rounded-3xl p-10 border-2 border-red-500/30"
            >
              <div className="text-4xl mb-6">❌</div>
              <h3 className="text-3xl font-bold mb-6 text-red-400">The Challenges</h3>
              <ul className="space-y-4">
                {[
                  'Static deals with no urgency',
                  'Limited fan interaction',
                  'Manual processes leaving revenue untapped',
                  'Disconnected sponsor opportunities'
                ].map((item, i) => (
                  <li key={i} className="flex items-start space-x-3">
                    <span className="text-red-400 text-xl">•</span>
                    <span className="text-gray-300 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Solutions */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-strong rounded-3xl p-10 border-2 border-neon-blue/30"
            >
              <div className="text-4xl mb-6">✨</div>
              <h3 className="text-3xl font-bold mb-6 text-neon-blue">Our Commerce Solution</h3>
              <ul className="space-y-4">
                {[
                  'Dynamic flash deals that create FOMO',
                  'Instant fan engagement and purchases',
                  'Automated revenue flow for athletes',
                  'Seamless integration across sports'
                ].map((item, i) => (
                  <li key={i} className="flex items-start space-x-3">
                    <span className="text-neon-blue text-xl">✓</span>
                    <span className="text-gray-300 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Impact Section - Cards Grid */}
      <section className="py-32 bg-gradient-to-b from-space-gray to-deep-navy">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl lg:text-6xl font-bold mb-6">
              Position Your Program as an
              <span className="text-gradient block mt-2">NIL Leader</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: '💰',
                title: 'Diversified Revenue',
                desc: 'Beyond traditional collectives'
              },
              {
                icon: '🔥',
                title: 'Viral Experiences',
                desc: 'Strengthen community ties'
              },
              {
                icon: '📈',
                title: 'Scale Sports',
                desc: 'Football, basketball, baseball'
              },
              {
                icon: '🚀',
                title: 'Innovation Partner',
                desc: 'Focused on results'
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-strong rounded-2xl p-8 hover-lift neon-box group cursor-pointer"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials - Unique Layout */}
      {/* <section className="py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold text-center mb-20"
          >
            Trusted by <span className="text-gradient">Innovators</span>
          </motion.h2>

          <div className="grid lg:grid-cols-2 gap-8">
            {[
              {
                quote: "Likeness Social transformed how we approach athlete opportunities.",
                author: "Power 5 Collective Director",
                role: "Anonymous"
              },
              {
                quote: "Seamless platform that delivers real revenue.",
                author: "Marketing Lead",
                role: "University Program"
              }
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="glass-strong rounded-3xl p-10 hover-lift"
              >
                <div className="text-neon-blue text-6xl mb-4">"</div>
                <p className="text-2xl font-light mb-6 italic">
                  {testimonial.quote}
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-neon-blue to-neon-purple rounded-full"></div>
                  <div>
                    <p className="font-semibold">{testimonial.author}</p>
                    <p className="text-sm text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* CTA Section */}
      <section id="contact" className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-neon-pink/20 via-neon-purple/20 to-neon-blue/20"></div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto px-6 text-center relative z-10"
        >
          <h2 className="text-6xl lg:text-7xl font-bold mb-8">
            Ready to <span className="text-gradient">Elevate Your NIL Program</span>?
          </h2>
          <p className="text-2xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Schedule a private demo to see the platform in action—tailored for
            your athletes and sponsors.
          </p>

          <button
            onClick={() => setIsContactModalOpen(true)}
            className="inline-block px-12 py-6 bg-gradient-to-r from-neon-pink to-neon-purple rounded-full font-bold text-2xl hover:shadow-2xl hover:shadow-neon-pink/50 transition-all hover:scale-105"
          >
            Book Your Demo Today
          </button>

          <p className="mt-8 text-gray-400 text-sm">
            ⚡ Limited pilot spots available for QI 2026—secure yours now.
          </p>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-space-gray py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <p className="text-xl font-bold flex items-center">
                <span><img src="/logo_fullsize_b&w2.png" alt="" className='w-10 h-10 inline-block mr-2' /></span>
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

      {/* Contact Modal */}
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
    </main>
  )
}

