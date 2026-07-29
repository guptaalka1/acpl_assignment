import ShinyBadge from '../ui/ShinyBadge'

const partners = [
  'Netskope',
  'Zscaler',
  'Fortinet',
  'Cloudflare',
  'Palo Alto Networks',
  'Okta',
  'Crowdstrike',
  'Microsoft',
  'Klassify',
  'Attackfence',
]

const expertiseAreas = [
  'Network Security',
  'Endpoint Security',
  'Identity & Access Management',
  'Cloud Security',
  'Zero Trust',
  'Application Security',
  'SIEM & SOAR',
  'Data Classification',
  'Data Security',
  'Email Security',
]

function EcosystemIcon({ index, shield = false }) {
  if (shield) {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2 20 5v6c0 5.2-3.3 9-8 11-4.7-2-8-5.8-8-11V5l8-3Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="m8.5 12 2.2 2.2 4.8-5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  const variants = [
    <path
      key="nodes"
      d="M5 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm14 2a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM12 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM6.7 6.2l4.1 11.2m6.5-9.2-4.1 9.2M7 5h10"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />,
    <path
      key="cloud"
      d="M7 18h11a4 4 0 0 0 .6-8A6 6 0 0 0 7.4 8 5 5 0 0 0 7 18Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />,
    <path
      key="grid"
      d="M4 5h6v6H4V5Zm10 0h6v6h-6V5ZM4 15h6v4H4v-4Zm10 0h6v4h-6v-4Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />,
    <path
      key="gear"
      d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0-5 1 2.2 2.4.7 2-1.1 1.8 1.8-1.1 2 .7 2.4L21 12l-2.2 1-.7 2.4 1.1 2-1.8 1.8-2-1.1-2.4.7L12 21l-1-2.2-2.4-.7-2 1.1-1.8-1.8 1.1-2-.7-2.4L3 12l2.2-1 .7-2.4-1.1-2 1.8-1.8 2 1.1 2.4-.7L12 3Z"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />,
  ]

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {variants[index % variants.length]}
    </svg>
  )
}

function EcosystemCard({ name, index, solution = false }) {
  const accent = solution ? '#E41F26' : '#FFFFFF'

  return (
    <div
      className="relative flex min-h-20 flex-col items-center justify-center bg-[#230202]/80 px-2 py-3 text-center"
      style={{ border: `1px solid ${accent}66` }}
    >
      <span
        className="absolute -left-px -top-px h-2.5 w-2.5 border-l-2 border-t-2"
        style={{ borderColor: accent }}
        aria-hidden="true"
      />
      <span
        className="absolute -right-px -top-px h-2.5 w-2.5 border-r-2 border-t-2"
        style={{ borderColor: accent }}
        aria-hidden="true"
      />
      <span
        className="absolute -bottom-px -left-px h-2.5 w-2.5 border-b-2 border-l-2"
        style={{ borderColor: accent }}
        aria-hidden="true"
      />
      <span
        className="absolute -bottom-px -right-px h-2.5 w-2.5 border-b-2 border-r-2"
        style={{ borderColor: accent }}
        aria-hidden="true"
      />
      <span className="h-7 w-7 text-white">
        <EcosystemIcon index={index} shield={solution && index === 4} />
      </span>
      <span className="mt-1.5 text-[10px] font-medium leading-tight text-red-50/90 sm:text-xs">
        {name}
      </span>
    </div>
  )
}

function PartnersEcosystem() {
  const topXs = [100, 300, 500, 700, 900]
  const bottomXs = [100, 300, 500, 700, 900]

  return (
    <section
      className="w-full overflow-hidden px-6 py-16 text-white sm:py-20"
      style={{ backgroundColor: '#180101' }}
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex justify-center">
          <ShinyBadge>Partners &amp; Expertise</ShinyBadge>
        </div>
        <h2 className="mx-auto mt-8 max-w-4xl text-center text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          Powerful Solutions
          <br />
          with Trusted <span className="text-[#E41F26]">Partners</span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-6 text-red-50/70">
          ACPL partners with the world&apos;s top cybersecurity innovators to
          deliver integrated, best-in-class solutions across cloud, data,
          identity, and network security ecosystems.
        </p>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {partners.map((partner, index) => (
            <EcosystemCard key={partner} name={partner} index={index} />
          ))}
        </div>

        <div className="relative mx-auto h-60 max-w-5xl sm:h-72">
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 1000 280"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            {topXs.map((x, i) => {
              const d = `M${x} 0 C${x} 90, 500 80, 500 130`
              return (
                <g key={`top-${x}`}>
                  <path d={d} stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
                  <path
                    d={d}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    pathLength="100"
                    strokeDasharray="8 92"
                    className="animate-[flow-down_2.4s_linear_infinite]"
                    style={{ animationDelay: `${i * 0.28}s` }}
                  />
                </g>
              )
            })}
            {bottomXs.map((x, i) => {
              const d = `M500 150 C500 205, ${x} 190, ${x} 280`
              return (
                <g key={`bottom-${x}`}>
                  <path d={d} stroke="rgba(228,31,38,0.3)" strokeWidth="1.2" />
                  <path
                    d={d}
                    stroke="#E41F26"
                    strokeWidth="2"
                    strokeLinecap="round"
                    pathLength="100"
                    strokeDasharray="8 92"
                    className="animate-[flow-down_2.4s_linear_infinite]"
                    style={{ animationDelay: `${i * 0.28}s` }}
                  />
                </g>
              )
            })}
          </svg>

          <div className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#E41F26] shadow-[0_0_25px_rgba(228,31,38,.35)] sm:h-16 sm:w-16">
            <svg
              viewBox="0 0 32 32"
              fill="none"
              className="h-8 w-8 stroke-white"
              aria-hidden="true"
            >
              <path
                d="M16 4v24M8 9c4 0 5 3 5 7s-1 7-5 7M24 9c-4 0-5 3-5 7s1 7 5 7M5 16h22"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {expertiseAreas.map((area, index) => (
            <EcosystemCard
              key={area}
              name={area}
              index={index}
              solution
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default PartnersEcosystem
