import React from 'react'
import { useParams, Link } from 'react-router-dom'
import packages from '../data/packages.js'

export default function PackageDetails() {
  const { id } = useParams()
  const pkg = packages.find(p => String(p.id) === String(id))

  if (!pkg) {
    return (
      <section className="container-px py-12">
        <h1 className="text-2xl font-semibold mb-4">Package not found</h1>
        <Link to="/packages" className="text-primary hover:underline">Back to packages</Link>
      </section>
    )
  }

  return (
    <section className="container-px py-10">
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="rounded-xl overflow-hidden shadow">
          <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" loading="eager" />
        </div>
        <div>
          <h1 className="text-3xl font-bold mb-2">{pkg.title}</h1>
          <p className="text-gray-700 mb-4">{pkg.details}</p>
          <div className="mb-4">
            <h3 className="font-semibold mb-1">Itinerary</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>Day 1: Arrival and orientation</li>
              <li>Day 2: Guided city tour and local cuisine</li>
              <li>Day 3: Outdoor adventure and free time</li>
              <li>Day 4: Cultural immersion and shopping</li>
              <li>Day 5: Departure</li>
            </ul>
          </div>
          <div className="mb-6">
            <h3 className="font-semibold mb-1">Location</h3>
            <p className="text-gray-700">{pkg.location || 'Multiple locations available'}</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-2xl font-bold text-primary">{pkg.price}</span>
            <Link to={`/booking?package=${pkg.id}`} className="btn-primary">Book Now</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
