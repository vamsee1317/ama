import React from 'react'

export default function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <img
            src="https://www.achieversit.com/assets/images/AIT-white.jpg"
            alt="logo"
            className="h-12 w-12 object-contain"
          />
        </div>

        {/* Navbar */}
        <nav>
          <ul className="flex items-center gap-8 text-gray-700 font-medium">
            <li className="hover:text-indigo-600 cursor-pointer transition">Home</li>
            <li className="hover:text-indigo-600 cursor-pointer transition">About</li>
            <li className="hover:text-indigo-600 cursor-pointer transition">Contact</li>
          </ul>
        </nav>

      </div>
    </header>
  )
}
