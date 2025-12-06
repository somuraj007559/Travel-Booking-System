import React from 'react'

export default function Logo() {
  return (
    <div className="w-9 h-9 rounded-lg bg-primary text-white grid place-items-center shadow">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M10.5 3.75l-.458 3.211a48.424 48.424 0 00-5.657 2.498c-.69.345-1.196.969-1.385 1.721L2.25 15l2.25-.75 1.5 3 1.5-3 2.25.75.75-3 .75-3 9-4.5-10.5-1.5z" />
        <path d="M12.75 12.75l2.69.897a48.424 48.424 0 015.657 2.498c.69.344 1.196.969 1.385 1.721L21.75 21l-2.25-.75-1.5 3-1.5-3-2.25.75-.75-3-.75-3" />
      </svg>
    </div>
  )
}
