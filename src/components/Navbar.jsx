import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Logo from './Logo.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const navItemClass = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium hover:text-primary hover:bg-primary/10 transition ${
      isActive ? 'text-primary' : 'text-gray-700'
    }`

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-100">
      <nav className="container-px">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Logo />
            <span className="font-bold text-lg">Wanderly</span>
          </Link>

          <div className="hidden md:flex items-center gap-2">
            <NavLink to="/" className={navItemClass} end>Home</NavLink>
            <a href="#destinations" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary hover:bg-primary/10 transition">Destinations</a>
            <NavLink to="/packages" className={navItemClass}>Packages</NavLink>
            <a href="#contact" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary hover:bg-primary/10 transition">Contact</a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setOpen(!open)} aria-label="Toggle menu" className="p-2 rounded-md hover:bg-gray-100">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden pb-4 space-y-1">
            <NavLink to="/" className={navItemClass} end onClick={() => setOpen(false)}>Home</NavLink>
            <a href="#destinations" className="block px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary hover:bg-primary/10 transition" onClick={() => setOpen(false)}>Destinations</a>
            <NavLink to="/packages" className={navItemClass} onClick={() => setOpen(false)}>Packages</NavLink>
            <a href="#contact" className="block px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary hover:bg-primary/10 transition" onClick={() => setOpen(false)}>Contact</a>
          </div>
        )}
      </nav>
    </header>
  )
}
