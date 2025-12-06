import React, { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import packages from '../data/packages.js'

export default function Booking() {
  const [params] = useSearchParams()
  const pkgId = params.get('package')
  const pkg = useMemo(() => packages.find(p => String(p.id) === String(pkgId)), [pkgId])

  const [form, setForm] = useState({
    name: '',
    email: '',
    date: '',
    packageId: pkg?.id || ''
  })

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    alert(`Booking submitted!\nName: ${form.name}\nEmail: ${form.email}\nDate: ${form.date}\nPackage: ${form.packageId}`)
  }

  return (
    <section className="container-px py-10">
      <h1 className="text-3xl font-bold mb-6">Book Your Trip</h1>
      <form onSubmit={handleSubmit} className="card p-6 max-w-xl">
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Name</label>
          <input type="text" name="name" value={form.name} onChange={handleChange} required className="w-full rounded-md border-gray-300 focus:border-primary focus:ring-primary" />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Email</label>
          <input type="email" name="email" value={form.email} onChange={handleChange} required className="w-full rounded-md border-gray-300 focus:border-primary focus:ring-primary" />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Date</label>
          <input type="date" name="date" value={form.date} onChange={handleChange} required className="w-full rounded-md border-gray-300 focus:border-primary focus:ring-primary" />
        </div>
        <div className="mb-6">
          <label className="block text-sm font-medium mb-1">Package</label>
          <select name="packageId" value={form.packageId} onChange={handleChange} required className="w-full rounded-md border-gray-300 focus:border-primary focus:ring-primary">
            <option value="" disabled>Select a package</option>
            {packages.map(p => (
              <option key={p.id} value={p.id}>{p.title} — {p.price}</option>
            ))}
          </select>
        </div>
        <button type="submit" className="btn-primary">Submit Booking</button>
      </form>
    </section>
  )
}
