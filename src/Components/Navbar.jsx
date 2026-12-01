
import React, { useState } from 'react'
import { logo } from "../assets"
import { navLinks } from "../Constant/index"

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  const goToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
    setMenuOpen(false)
  }

  const goHome = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
    setMenuOpen(false)
  }

  return (
    <header className='sticky top-0 z-50 flex justify-between items-center px-4 sm:px-8 lg:px-12 py-3 sm:py-4 gap-3 bg-white'>

      {/* Tesla Logo - Home */}
      <button
        onClick={goHome}
        aria-label="Go to Home"
        className="cursor-pointer"
      >
        <img
          src={logo}
          alt="Tesla Home"
          className="w-24 md:w-28 object-contain"
        />
      </button>

      {/* Desktop Navigation */}
      <nav className='hidden items-center lg:flex gap-x-4'>
        {navLinks.map(({ id, title }) => (
          <button
            key={id}
            onClick={() => goToSection(id)}
            className='cursor-pointer rounded-md py-[6px] px-2 font-medium hover:bg-gray-200'
          >
            {title}
          </button>
        ))}
      </nav>

      {/* Shop, Account and Menu */}
      <div className='flex items-center gap-x-1 sm:gap-x-3'>

        <a
          href="https://shop.tesla.com/"
          target="_blank"
          rel="noopener noreferrer"
          className='cursor-pointer rounded-md py-[6px] px-2 font-medium hover:bg-gray-200'
        >
          Shop
        </a>

        <a
          href="https://www.tesla.com/teslaaccount"
          target="_blank"
          rel="noopener noreferrer"
          className='cursor-pointer rounded-md py-[6px] px-2 font-medium hover:bg-gray-200'
        >
          Account
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className='cursor-pointer rounded-md py-[6px] px-2 font-medium hover:bg-gray-200'
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <nav className='absolute top-full right-4 z-50 w-56 rounded-lg bg-white p-3 shadow-xl lg:hidden'>
          {navLinks.map(({ id, title }) => (
            <button
              key={id}
              onClick={() => goToSection(id)}
              className='block w-full text-left cursor-pointer rounded-md px-3 py-3 font-medium hover:bg-gray-200'
            >
              {title}
            </button>
          ))}

          
        </nav>
      )}

    </header>
  )
}

export default Navbar
