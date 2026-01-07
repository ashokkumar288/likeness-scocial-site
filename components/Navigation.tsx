'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-strong">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold flex items-center">
            <span><img src="/logo_fullsize_b&w2.png" alt="" className="w-10 h-10 inline-block mr-2" /></span>
            <span className="text-gradient">Likeness</span>
            <span className="text-white">Social</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="hover:text-neon-blue transition-colors">
              Home
            </Link>
            <Link href="/platform" className="hover:text-neon-blue transition-colors">
              Platform
            </Link>
            <a
              href="#contact"
              className="px-6 py-2 bg-gradient-to-r from-neon-pink to-neon-purple rounded-full hover:shadow-lg hover:shadow-neon-pink/50 transition-all"
            >
              Contact Us
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden"
          >
            <div className="space-y-2">
              <span className={`block w-8 h-0.5 bg-white transition-transform ${isOpen ? 'rotate-45 translate-y-2.5' : ''}`}></span>
              <span className={`block w-8 h-0.5 bg-white transition-opacity ${isOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block w-8 h-0.5 bg-white transition-transform ${isOpen ? '-rotate-45 -translate-y-2.5' : ''}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 space-y-4">
            <Link href="/" className="block hover:text-neon-blue transition-colors">
              Home
            </Link>
            <Link href="/platform" className="block hover:text-neon-blue transition-colors">
              Platform
            </Link>
            <a
              href="#contact"
              className="block px-6 py-2 bg-gradient-to-r from-neon-pink to-neon-purple rounded-full text-center"
            >
              Book Demo
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}

