import React from 'react'
import PackageCard from '../components/PackageCard.jsx'
import packages from '../data/packages.js'

export default function Packages() {
  return (
    <section className="container-px py-10">
      <h1 className="text-3xl font-bold mb-6">Travel Packages</h1>
      <p className="text-gray-700 mb-6">Explore our curated selection of trips. All packages include accommodation and guided activities. Images are lazy-loaded for performance.</p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {packages.map((pkg) => (
          <PackageCard key={pkg.id} pkg={pkg} />
        ))}
      </div>
    </section>
  )
}
