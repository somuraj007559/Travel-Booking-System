import React from 'react'
import HeroSection from '../components/HeroSection.jsx'
import PackageCard from '../components/PackageCard.jsx'
import packages from '../data/packages.js'
import { Link } from 'react-router-dom'

export default function Home() {
  const popular = packages.slice(0, 6)

  const destinations = [
    'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1526779259212-756e94b2e4bb?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2069&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1505761671935-60b3a7427bad?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1468773563294-43d0f0b5c2ed?q=80&w=2070&auto=format&fit=crop',
  ]

  return (
    <div>
      <HeroSection />

      <section className="container-px py-12">
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-2xl font-bold">Popular Packages</h2>
          <Link to="/packages" className="text-primary hover:underline">View all</Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popular.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </section>

      <section id="destinations" className="container-px py-12">
        <h2 className="text-2xl font-bold mb-6">Top Destinations</h2>
        <div className="grid gap-4 grid-cols-2 sm:grid-cols-3">
          {destinations.map((src, idx) => (
            <div key={idx} className="relative overflow-hidden rounded-xl">
              <img src={src} alt="Destination" className="h-40 w-full object-cover hover:scale-105 transition" loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      <section className="container-px py-12">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <img src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=2069&auto=format&fit=crop" alt="About" className="rounded-xl shadow-md" loading="lazy" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-4">Why travel with Wanderly?</h2>
            <p className="text-gray-700 mb-4">We handpick the best experiences and accommodations so you can focus on making memories. Our travel experts curate itineraries tailored to every kind of traveler.</p>
            <ul className="space-y-2 text-gray-700 list-disc list-inside">
              <li>Best price guarantee</li>
              <li>24/7 customer support</li>
              <li>Flexible booking</li>
            </ul>
            <div className="mt-6 flex gap-3">
              <Link to="/packages" className="btn-primary">Explore Packages</Link>
              <Link to="/booking" className="btn-secondary">Book Now</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
