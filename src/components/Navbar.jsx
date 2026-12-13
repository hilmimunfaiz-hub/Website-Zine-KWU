import { useState } from 'react'
import logoSvg from '../assets/Logo plĕsir.svg'

const NAV_ITEMS = [
  { label: 'Home', href: '#hero' },
  { label: 'Kind of People', href: '#kind-of-people' },
  { label: 'About', href: '#about' },
  { label: 'Collection', href: '#collection' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLinkClick = (e, href) => {
    const target = document.querySelector(href)
    if (target) {
      e.preventDefault()
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' })
    }
    setMenuOpen(false)
  }

  return (
    <header className="relative z-40 w-full bg-cream">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 pt-5 pb-3 md:px-10 md:py-6 lg:px-[76px] lg:pt-7 lg:pb-4">
        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="flex min-h-[44px] min-w-[44px] flex-col items-start justify-center gap-[5px] p-1 md:hidden"
        >
          <span className="block h-[3.5px] w-[26px] rounded-full bg-orange transition-transform" />
          <span className="block h-[3.5px] w-[26px] rounded-full bg-orange transition-opacity" />
          <span className="block h-[3.5px] w-[26px] rounded-full bg-orange transition-transform" />
        </button>

        {/* Desktop Logo */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, '#hero')}
          className="hidden shrink-0 items-center md:inline-flex"
          aria-label="plĕsir home"
        >
          <img src={logoSvg} alt="plĕsir" className="h-[44px] w-auto lg:h-[46px]" />
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center md:flex md:gap-5 lg:gap-8"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className="text-[14px] font-normal text-[#111111] transition-colors hover:text-blue lg:text-[15px]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-blue px-6 py-2 text-[14px] font-medium text-white transition-colors hover:bg-navy lg:ml-1 lg:px-7 lg:text-[15px]"
          >
            Contact Us
          </a>
        </nav>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full z-50 border-b-[1.5px] border-black bg-cream px-4 pb-5 pt-2 shadow-md md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="flex min-h-[44px] items-center text-[15px] font-medium text-[#111111] hover:text-orange"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, '#contact')}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-blue px-6 py-2.5 text-[15px] font-medium text-white hover:bg-navy"
              >
                Contact Us
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
