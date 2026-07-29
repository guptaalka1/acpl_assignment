import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import ShinyBadge from '../ui/ShinyBadge'
import { primaryButtonClasses } from '../ui/buttonStyles'

const cyberCarePillars = [
  'One Engineering Bench',
  'Multi-Vendor Expertise',
  'All-in-One Security Hub',
  'Customer-Led Engagements',
]

function CyberCareIcon({ type }) {
  if (type === 'layers') {
    return (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="m24 5 18 10-18 10L6 15 24 5Zm-18 19 18 10 18-10M6 33l18 10 18-10"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  if (type === 'growth') {
    return (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M7 40h35M10 34l9-10 7 5 13-17M31 12h8v8M12 40V29m8 11V26m8 14V30m8 10V20"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  if (type === 'engineer') {
    return (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M17 17a7 7 0 1 0 14 0 7 7 0 0 0-14 0Zm-6 25v-5c0-6 5-10 13-10s13 4 13 10v5H11Zm27-19 2-1 3 3-1 2 1 3 2 1v4l-2 1-1 3 1 2-3 3-2-1"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M24 8V4m0 40v-4M8 24H4m40 0h-4M12.7 12.7 10 10m28 28-2.7-2.7m0-22.6L38 10M10 38l2.7-2.7M24 14a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 5v5l4 3"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function CyberCare() {
  const [activeIndex, setActiveIndex] = useState(0)

  const columns = [
    ['engineer', 'gear', 'layers', 'growth'],
    ['layers', 'engineer', 'growth', 'gear'],
    ['gear', 'growth', 'engineer', 'layers'],
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % cyberCarePillars.length)
    }, 1800)
    return () => clearInterval(timer)
  }, [])

  const progress =
    cyberCarePillars.length <= 1
      ? 100
      : (activeIndex / (cyberCarePillars.length - 1)) * 100

  return (
    <section
      className="w-full px-6 py-16 text-white sm:py-20"
      style={{ backgroundColor: '#180101' }}
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <ShinyBadge>CyberCare Pro</ShinyBadge>
          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
            One Bench, One <span className="text-[#E41F26]">Banner</span>
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-6 text-red-50/75">
            At the heart of ACPL is CyberCare — a unified services framework
            that seamlessly integrates advisory, implementation, and managed
            security, ensuring resilient, scalable, and outcome-driven
            protection across your enterprise.
          </p>

          <ol className="relative mt-10 ml-3">
            <span
              className="absolute top-2 bottom-2 left-1.25 w-px bg-[#E41F26]/20"
              aria-hidden="true"
            />
            <span
              className="absolute top-2 left-1 w-0.5 origin-top bg-[#E41F26] transition-all duration-700 ease-out"
              style={{ height: `calc(${progress}% - 0.5rem)` }}
              aria-hidden="true"
            />

            {cyberCarePillars.map((pillar, index) => {
              const isActive = index === activeIndex
              const isPassed = index < activeIndex

              return (
                <li
                  key={pillar}
                  className={`relative flex min-h-16 items-center pl-8 transition-all duration-500 ${
                    isActive
                      ? 'scale-105 text-xl font-bold text-[#E41F26] sm:text-2xl'
                      : isPassed
                        ? 'text-base font-semibold text-[#E41F26]/70'
                        : 'text-base font-medium text-[#E41F26]/35'
                  }`}
                >
                  <span
                    className={`absolute left-0 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full transition-all duration-500 ${
                      isActive
                        ? 'bg-[#E41F26] shadow-[0_0_16px_#E41F26]'
                        : isPassed
                          ? 'bg-[#E41F26]'
                          : 'bg-[#E41F26]/30'
                    }`}
                  />
                  {pillar}
                </li>
              )
            })}
          </ol>

          <NavLink
            to="/contact"
            className={`${primaryButtonClasses} mt-8`}
          >
            Request a Demo
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 stroke-current"
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </NavLink>
        </div>

        <div className="relative h-112 overflow-hidden sm:h-128">
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-linear-to-b from-[#180101] to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-linear-to-t from-[#180101] to-transparent" />

          <div className="grid h-full grid-cols-3 gap-3">
            {columns.map((icons, columnIndex) => {
              const direction =
                columnIndex === 1 ? 'animate-marquee-down' : 'animate-marquee-up'
              const loopIcons = [...icons, ...icons]

              return (
                <div key={`column-${columnIndex}`} className="overflow-hidden">
                  <div className={`flex flex-col gap-3 ${direction}`}>
                    {loopIcons.map((type, iconIndex) => (
                      <div
                        key={`${type}-${columnIndex}-${iconIndex}`}
                        className="flex aspect-square items-center justify-center rounded-xl border border-[#E41F26]/35 bg-[#230202]/50 text-red-50/80"
                      >
                        <div className="h-12 w-12 sm:h-14 sm:w-14">
                          <CyberCareIcon type={type} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default CyberCare
