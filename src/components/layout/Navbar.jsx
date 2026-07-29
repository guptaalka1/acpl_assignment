import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import AcplLogo from '../ui/AcplLogo'
import { outlineButtonClasses } from '../ui/buttonStyles'

const navigation = [
  { label: 'Services', to: '/#services' },
  { label: 'Products', to: '/#products' },
  { label: 'ACPL Global', to: '/about' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="sticky top-0 z-20 px-4 pt-4 sm:px-6">
      <nav
        className="mx-auto max-w-7xl rounded-2xl border border-[#E41F26]/45 bg-[#3B0000]/55 px-5 py-4 shadow-[0_12px_40px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:px-6"
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between gap-4">
          <AcplLogo />

          <ul className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <li key={item.label}>
                <NavLink
                  to={item.to}
                  className="text-sm font-medium text-white/90 transition hover:text-white"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <NavLink
            to="/contact"
            className={`${outlineButtonClasses} hidden min-h-10 px-5 py-2 text-xs md:inline-flex`}
          >
            Schedule A Call
          </NavLink>

          <button
            type="button"
            className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-[#E41F26]/60 text-white transition hover:bg-[#E41F26]/15 md:hidden"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
          >
            <span className="sr-only">
              {isOpen ? 'Close menu' : 'Open menu'}
            </span>
            <span
              className={`absolute h-0.5 w-5 bg-current transition duration-300 ${
                isOpen ? 'rotate-45' : '-translate-y-1.5'
              }`}
            />
            <span
              className={`absolute h-0.5 w-5 bg-current transition duration-300 ${
                isOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute h-0.5 w-5 bg-current transition duration-300 ${
                isOpen ? '-rotate-45' : 'translate-y-1.5'
              }`}
            />
          </button>
        </div>

        <div
          className={`grid transition-all duration-300 md:hidden ${
            isOpen
              ? 'grid-rows-[1fr] opacity-100'
              : 'pointer-events-none grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <div className="mt-4 border-t border-white/10 pt-4">
              <ul className="flex flex-col">
                {navigation.map((item) => (
                  <li key={item.label}>
                    <NavLink
                      to={item.to}
                      onClick={closeMenu}
                      className="block rounded-lg px-3 py-3 text-sm font-medium text-white/90 transition hover:bg-white/10 hover:text-white"
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
              <NavLink
                to="/contact"
                onClick={closeMenu}
                className={`${outlineButtonClasses} mt-3 w-full text-xs`}
              >
                Schedule A Call
              </NavLink>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
