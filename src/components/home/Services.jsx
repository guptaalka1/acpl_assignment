import ShinyBadge from '../ui/ShinyBadge'

const services = [
  {
    number: '01',
    title: 'Managed Services',
    description:
      "ACPL's Managed Security Services provide 24×7 protection, monitoring, and optimization across networks, cloud, and endpoints—reducing risks, ensuring compliance, and maintaining resilient security with expert SOC support and measurable outcomes.",
    icon: 'managed',
  },
  {
    number: '02',
    title: 'Assessment & POCs',
    description:
      'We assess your existing security posture and validate new solutions through hands-on Proofs of Concept, uncovering gaps, benchmarking performance, and ensuring measurable outcomes before large-scale implementation or investment decisions.',
    icon: 'assessment',
  },
  {
    number: '03',
    title: 'Implementation',
    description:
      "ACPL's certified engineers deploy and integrate leading cybersecurity platforms seamlessly into your environment — ensuring secure configurations, policy alignment, and optimized performance for faster time-to-value and minimal business disruption.",
    icon: 'implementation',
  },
  {
    number: '04',
    title: 'Health Checks',
    description:
      'Our Health Checks identify configuration gaps, performance issues, and security blind spots — enabling fine-tuned optimization, risk reduction, and continuous improvement across networks, endpoints, and cloud environments.',
    icon: 'health',
  },
]

function ServiceIcon({ type }) {
  if (type === 'assessment') {
    return (
      <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className="h-full w-full">
        <rect x="14" y="10" width="36" height="50" rx="3" stroke="currentColor" strokeWidth="2.5" />
        <path d="M22 22h20M22 32h20M22 42h12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="52" cy="52" r="14" stroke="currentColor" strokeWidth="2.5" />
        <path d="M48 52l3 3 6-7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M62 62l8 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    )
  }

  if (type === 'implementation') {
    return (
      <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className="h-full w-full">
        <path
          d="M22 38c0-7 5-12 12-12 4 0 7 2 9 4"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M28 26l-4-8M34 22l2-8M40 26l6-6"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M38 34h22v8H50v20"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="50" cy="58" r="10" stroke="currentColor" strokeWidth="2.5" />
        <path d="M50 52v4l3 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  }

  if (type === 'health') {
    return (
      <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className="h-full w-full">
        <path
          d="M40 10c8 0 22 6 22 22 0 16-16 30-22 36-6-6-22-20-22-36 0-16 14-22 22-22Z"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <path d="M40 26v20M30 36h20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="44" y="48" width="22" height="26" rx="2" stroke="currentColor" strokeWidth="2.5" />
        <path d="M49 55h12M49 61h12M49 67h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M50 55l2 2 4-4M50 61l2 2 4-4M50 67l2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className="h-full w-full">
      <circle cx="32" cy="28" r="12" stroke="currentColor" strokeWidth="2.5" />
      <path d="M32 20v4M32 32v4M24 28h4M36 28h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="48" cy="36" r="10" stroke="currentColor" strokeWidth="2.5" />
      <path d="M48 29v4M48 39v4M41 36h4M51 36h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M20 62c0-10 8-16 20-16s20 6 20 16"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="M16 62h48" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

function Services() {
  return (
    <section
      id="services"
      className="w-full px-6 py-16 text-white sm:py-20"
      style={{ backgroundColor: '#1C0304' }}
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex justify-center">
          <ShinyBadge>Our Services</ShinyBadge>
        </div>

        <h2 className="mx-auto mt-8 max-w-4xl text-center text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          Precision-Engineered Cybersecurity for Complex{' '}
          <span className="text-[#E41F26]">Environments</span>
        </h2>
        <p className="mx-auto mt-5 max-w-3xl text-center text-base leading-7 text-red-50/85">
          From architecture to managed services, we partner with enterprises to
          implement security frameworks that deliver continuous visibility,
          resilience, and measurable business outcomes.
        </p>

        <div className="mt-12 flex flex-col gap-8 pb-24">
          {services.map((service, index) => (
            <article
              key={service.number}
              className="sticky min-h-80 overflow-hidden rounded-xl border border-[#E41F26]/60 px-6 py-10 shadow-[0_-10px_30px_rgba(0,0,0,0.22)] sm:min-h-96 sm:px-12 sm:py-12"
              style={{
                top: `calc(6rem + ${index * 1.75}rem)`,
                zIndex: index + 1,
                background:
                  'radial-gradient(ellipse at 55% 50%, #4A0000 0%, #260000 72%, #180000 100%)',
              }}
            >
              <div className="relative grid min-h-60 items-center gap-8 sm:min-h-72 sm:grid-cols-[15rem_1fr] sm:gap-14">
                <div className="mx-auto h-40 w-40 text-[#E41F26]/70 sm:h-56 sm:w-56">
                  <ServiceIcon type={service.icon} />
                </div>

                <div className="relative self-stretch">
                  <span
                    className="pointer-events-none absolute -top-4 left-0 select-none text-[8rem] font-bold leading-none text-[#E41F26]/10 sm:-top-5 sm:text-[11rem] lg:text-[12rem]"
                    aria-hidden="true"
                  >
                    {service.number}
                  </span>
                  <div className="relative pt-24 sm:pt-36">
                    <h3 className="text-2xl font-bold sm:text-3xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-red-50/75">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
