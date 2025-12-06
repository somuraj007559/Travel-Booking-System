import React from 'react'
import { Link } from 'react-router-dom'

export default function PackageCard({ pkg }) {
  return (
    <div className="card group">
      <div className="aspect-[4/3] overflow-hidden bg-gray-100">
        <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover group-hover:scale-105 transition" loading="lazy" />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1 line-clamp-1">{pkg.title}</h3>
        <p className="text-sm text-gray-600 line-clamp-2 mb-3">{pkg.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-primary font-semibold">{pkg.price}</span>
          <Link to={`/packages/${pkg.id}`} className="btn-secondary text-sm">View Details</Link>
        </div>
      </div>
    </div>
  )
}
