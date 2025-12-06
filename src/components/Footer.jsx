import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-50 border-t border-gray-100 mt-12">
      <div className="container-px py-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="font-semibold text-lg mb-3">Wanderly</h3>
          <p className="text-sm text-gray-600">Your trusted travel partner for unforgettable journeys around the globe.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Contact</h4>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>Email: hello@wanderly.com</li>
            <li>Phone: +1 (555) 123-4567</li>
            <li>Address: 123 Ocean Drive, Miami, FL</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm text-gray-700">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/packages">Packages</Link></li>
            <li><Link to="/booking">Book Now</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Follow</h4>
          <div className="flex gap-3 text-gray-600">
            <a href="#" className="hover:text-primary" aria-label="Twitter">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M19.633 7.997c.013.176.013.353.013.53 0 5.4-4.11 11.63-11.63 11.63-2.31 0-4.46-.676-6.266-1.84.322.038.63.05.965.05 1.91 0 3.67-.65 5.07-1.75a4.1 4.1 0 01-3.83-2.85c.254.037.507.062.773.062.37 0 .74-.05 1.086-.14a4.09 4.09 0 01-3.28-4.01v-.05c.546.303 1.18.49 1.85.515a4.08 4.08 0 01-1.83-3.39c0-.75.2-1.44.55-2.04a11.64 11.64 0 008.44 4.28 4.61 4.61 0 01-.1-.94 4.09 4.09 0 017.08-2.8 8.18 8.18 0 002.6-.99 4.1 4.1 0 01-1.8 2.25 8.2 8.2 0 002.36-.63 8.78 8.78 0 01-2.05 2.12z"/></svg>
            </a>
            <a href="#" className="hover:text-primary" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M7 2C4.239 2 2 4.239 2 7v10c0 2.761 2.239 5 5 5h10c2.761 0 5-2.239 5-5V7c0-2.761-2.239-5-5-5H7zm10 2c1.654 0 3 1.346 3 3v10c0 1.654-1.346 3-3 3H7c-1.654 0-3-1.346-3-3V7c0-1.654 1.346-3 3-3h10zm-5 3a5 5 0 100 10 5 5 0 000-10zm0 2.2a2.8 2.8 0 110 5.6 2.8 2.8 0 010-5.6zM17.5 6.75a1 1 0 100 2 1 1 0 000-2z"/></svg>
            </a>
            <a href="#" className="hover:text-primary" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M13.5 9H16l.5-3h-3V4.5c0-.87.28-1.5 1.7-1.5H16.5V0.1C16.24.07 15.37 0 14.37 0 12.26 0 10.8 1.24 10.8 3.52V6H8.5v3h2.3v9H13.5V9z"/></svg>
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-100 py-4 text-center text-sm text-gray-600">© {new Date().getFullYear()} Wanderly. All rights reserved.</div>
    </footer>
  )
}
