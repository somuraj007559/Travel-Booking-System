import React from 'react'
import { Link } from 'react-router-dom'

export default function HeroSection() {
  return (
    <section className="relative">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=2070&auto=format&fit=crop"
          alt="Travel"
          className="w-full h-[70vh] object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      <div className="relative container-px h-[70vh] flex items-center">
        <div className="max-w-2xl text-white">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 drop-shadow">Discover your next adventure</h1>
          <p className="text-lg sm:text-xl mb-6 opacity-95">Exclusive deals on top destinations worldwide. Travel smart with curated itineraries.</p>
          <Link to="/packages" className="btn-primary">Book Now</Link>
        </div>
      </div>
    </section>
  )
}
