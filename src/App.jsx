import React, { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'

const Home = lazy(() => import('./pages/Home.jsx'))
const Packages = lazy(() => import('./pages/Packages.jsx'))
const PackageDetails = lazy(() => import('./pages/PackageDetails.jsx'))
const Booking = lazy(() => import('./pages/Booking.jsx'))

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<div className="container-px py-10">Loading...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/packages/:id" element={<PackageDetails />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="*" element={<div className="container-px py-16"><h1 className="text-2xl font-semibold">404 - Page not found</h1></div>} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
