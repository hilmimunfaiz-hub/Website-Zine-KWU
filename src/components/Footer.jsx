import logoSvg from '../assets/Logo plĕsir.svg'

const EXPLORE_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Kind of People', href: '#kind-of-people' },
  { label: 'About', href: '#about' },
]

const DISCOVER_LINKS = [
  { label: 'Collection', href: '#collection' },
  { label: 'Contact Us', href: '#contact' },
]

export default function Footer() {
  const handleLinkClick = (event, href) => {
    const target = document.querySelector(href)
    if (!target) return

    event.preventDefault()
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' })
  }

  return (
    <footer className="w-full bg-navy px-4 pb-7 pt-10 text-cream md:px-10 md:pb-9 md:pt-12 lg:px-[76px] lg:pb-10 lg:pt-14">
      <div className="mx-auto max-w-[1288px]">
        <div className="grid grid-cols-[1fr_1fr] gap-x-8 md:grid-cols-[1.45fr_0.55fr_0.55fr] md:gap-x-12 lg:gap-x-16">
          <div className="col-span-2 mb-9 md:col-span-1 md:mb-0">
            <a
              href="#hero"
              onClick={(event) => handleLinkClick(event, '#hero')}
              aria-label="plĕsir home"
              className="inline-block"
            >
              <img
                src={logoSvg}
                alt="plĕsir"
                className="h-[58px] w-auto brightness-0 invert md:h-[76px] lg:h-[82px]"
              />
            </a>
            <p className="mt-4 max-w-[430px] text-[16px] leading-[1.55] text-cream md:mt-5 md:text-[18px] lg:text-[20px]">
              An independent travel zine about the places,
              <br className="hidden md:block" /> people, and stories of Solo.
            </p>
          </div>

          <nav aria-label="Explore" className="md:pt-2">
            <h2 className="mb-3 text-[15px] font-bold tracking-[0.08em] text-yellow md:text-[16px] lg:text-[18px]">
              EXPLORE
            </h2>
            <ul className="space-y-2">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(event) => handleLinkClick(event, link.href)}
                    className="inline-flex min-h-11 items-center text-[17px] text-cream md:min-h-[36px] md:text-[18px] lg:text-[20px]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Discover" className="md:pt-2">
            <h2 className="mb-3 text-[15px] font-bold tracking-[0.08em] text-yellow md:text-[16px] lg:text-[18px]">
              DISCOVER
            </h2>
            <ul className="space-y-2">
              {DISCOVER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(event) => handleLinkClick(event, link.href)}
                    className="inline-flex min-h-11 items-center text-[17px] text-cream md:min-h-[36px] md:text-[18px] lg:text-[20px]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 border-t border-cream/60 pt-5 text-[14px] md:mt-10 md:flex md:items-center md:justify-between md:pt-6 md:text-[16px] lg:mt-12 lg:text-[17px]">
          <p>© plĕsir</p>
          <p className="mt-3 md:mt-0">Made for the curious.</p>
        </div>
      </div>
    </footer>
  )
}
