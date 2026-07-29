import { NavLink } from 'react-router-dom'
import mapImage from '../../assets/map.png'
import netskopeLogo from '../../assets/Netskope-Primary-Logo-Reversed-Color-RGB 3.png'
import ShinyBadge from '../ui/ShinyBadge'
import {
  outlineButtonClasses,
  primaryButtonClasses,
} from '../ui/buttonStyles'

const heroStats = [
  {
    value: '1 M+',
    label: 'Professional Services Hours',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="h-8 w-8" aria-hidden="true">
        <circle cx="14" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
        <circle cx="26" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
        <path d="M6 30c0-5 3.5-8 8-8s8 3 8 8M18 30c0-5 3.5-8 8-8s8 3 8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="20" cy="20" r="3" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    value: '2,100+',
    label: 'Industry Certifications',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="h-8 w-8" aria-hidden="true">
        <rect x="10" y="6" width="20" height="24" rx="2" stroke="currentColor" strokeWidth="2" />
        <path d="M15 14h10M15 20h10M15 26h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="m24 28 3 2 5-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    value: '350+',
    label: 'Certified Engineers',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="h-8 w-8" aria-hidden="true">
        <circle cx="20" cy="12" r="5" stroke="currentColor" strokeWidth="2" />
        <path d="M10 32c0-6 4-10 10-10s10 4 10 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="20" cy="4" r="2" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    value: '400+',
    label: 'Active Clients',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="h-8 w-8" aria-hidden="true">
        <circle cx="12" cy="14" r="3.5" stroke="currentColor" strokeWidth="2" />
        <circle cx="20" cy="10" r="3.5" stroke="currentColor" strokeWidth="2" />
        <circle cx="28" cy="14" r="3.5" stroke="currentColor" strokeWidth="2" />
        <path d="M5 32c0-4 3-7 7-7s7 3 7 7M13 32c0-5 3-8 7-8s7 3 7 8M21 32c0-4 3-7 7-7s7 3 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
]

const heroPartnerLogos = Array.from({ length: 10 }, (_, index) => ({
  id: `netskope-${index + 1}`,
  src: netskopeLogo,
  alt: 'Netskope',
}))

function PartnerMarquee() {
  const logos = [...heroPartnerLogos, ...heroPartnerLogos]

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 pb-12 pt-4 lg:flex-row lg:items-center">
      <p className="shrink-0 text-sm font-medium text-white/90">
        Our Technology Partners and Expertise
      </p>
      <div className="relative min-w-0 flex-1 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-linear-to-r from-[#0A0000] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-linear-to-l from-[#0A0000] to-transparent" />
        <div className="flex w-max animate-marquee items-center gap-12">
          {logos.map((logo, index) => (
            <img
              key={`${logo.id}-${index}`}
              src={logo.src}
              alt={logo.alt}
              className="h-6 w-auto shrink-0 object-contain opacity-90 sm:h-7"
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function AustraliaMap() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-xl">
      <img
        src={mapImage}
        alt="Map of Australia"
        className="w-full object-contain drop-shadow-[0_0_40px_rgba(228,31,38,0.45)]"
      />
    </div>
  )
}

function Hero() {
  return (
    <section
      className="w-full overflow-hidden text-white"
      style={{
        background:
          'radial-gradient(ellipse at 70% 40%, #5A0A0A 0%, #2B0000 40%, #0A0000 100%)',
      }}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-8 pt-14 lg:grid-cols-2 lg:gap-6 lg:pt-20">
        <div>
          <ShinyBadge>
            <svg
              viewBox="0 0 20 20"
              className="h-4 w-4 text-[#FFCCCE]"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M10 1.5 12.2 7H18l-4.5 3.3L15.3 16 10 12.8 4.7 16l1.8-5.7L2 7h5.8L10 1.5Z" />
            </svg>
            35 Years of Excellence
          </ShinyBadge>

          <h1 className="mt-8 space-y-2 text-4xl font-medium leading-[1.14] tracking-tight sm:text-5xl lg:text-[3.5rem] xl:text-[4rem]">
            <span className="block">
              Assess{' '}
              <em className="font-normal text-[#E41F26] italic">
                with clarity.
              </em>
            </span>
            <span className="block">
              Implement{' '}
              <em className="font-normal text-[#E41F26] italic">
                with confidence.
              </em>
            </span>
            <span className="block">
              Deploy{' '}
              <em className="font-normal text-[#E41F26] italic">
                with precision.
              </em>
            </span>
            <span className="block">
              Manage{' '}
              <em className="font-normal text-[#E41F26] italic">
                seamlessly.
              </em>
            </span>
          </h1>

          <div className="mt-12 flex flex-wrap items-center gap-5">
            <NavLink
              to="/contact"
              className={`${primaryButtonClasses} min-h-14 gap-5 rounded-xl px-8 text-base`}
            >
              Talk to Our Experts
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </NavLink>
            <NavLink
              to="/#insights"
              className={`${outlineButtonClasses} min-h-14 rounded-xl px-7 text-base`}
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              View Our Resources
            </NavLink>
          </div>
        </div>

        <AustraliaMap />
      </div>

      <div className="mx-auto grid max-w-7xl gap-4 px-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {heroStats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center rounded-lg border border-[#E41F26]/40 bg-[#2A0505]/70 px-4 py-6 text-center"
          >
            <div className="text-white/80">{stat.icon}</div>
            <p className="mt-3 text-3xl font-bold text-[#E41F26]">{stat.value}</p>
            <p className="mt-1 text-xs text-white/80">{stat.label}</p>
          </div>
        ))}
      </div>

      <PartnerMarquee />
    </section>
  )
}

export default Hero
