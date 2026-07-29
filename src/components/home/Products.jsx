import FeatureBox from '../ui/FeatureBox'
import ShinyBadge from '../ui/ShinyBadge'
import { primaryButtonClasses } from '../ui/buttonStyles'

const products = [
  {
    tag: 'Klassify',
    title: 'Klassify — Data Knows Its Place',
    description:
      'Klassify helps enterprises identify, classify, and protect sensitive data across endpoints and cloud, ensuring compliance, visibility, and strong governance.',
    image: 'https://picsum.photos/seed/klassify-dash/700/420',
    tags: ['Data Discovery', 'Data Classification', 'Data Protection', 'Regulatory Compliance'],
    cta: 'Explore Klassify',
    features: [
      'Auto-discover and tag scattered sensitive data across endpoints, servers, and cloud drives.',
      'Real-time email classification to prevent accidental or malicious data leakage.',
      'AI-powered screenshot and image DLP to detect and block sensitive content in visual formats.',
      'Enforce data handling policies at source — before files are shared, copied, or uploaded.',
      'Seamless metadata labelling that integrates with DLP, CASB, and M365 for end-to-end policy enforcement.',
    ],
    imageLeft: true,
  },
  {
    tag: 'AttackFence',
    title: 'AttackFence -',
    description:
      'Intelligent NDR and log management with unified visibility, threat detection, and automated response across enterprise environments.',
    image: 'https://picsum.photos/seed/attackfence-dash/700/420',
    tags: ['NDR', 'XDR', 'Log Manager', 'NBAD'],
    cta: 'Explore Attackfence',
    features: [
      'Enriches SIEM/XDR with high-fidelity network telemetry to cut false positives.',
      'Prioritises high-risk threats so SOC teams focus only on what matters.',
      "Exposes lateral movement that EDR alone can't see.",
      'Feeds clean, contextual logs to SOAR for faster automated playbooks and auto-remediation.',
      'Acts as a unified sensor layer powering MDR/SOC efficiency across IT, OT, IoT, and cloud.',
    ],
    imageLeft: false,
  },
  {
    tag: 'CVE Hub',
    title: 'CVE Hub -',
    description:
      'Klassify helps enterprises identify, classify, and protect sensitive data across endpoints and cloud, ensuring compliance, visibility, and strong governance.',
    image: 'https://picsum.photos/seed/cvehub-dash/700/420',
    tags: ['Data Discovery', 'Data Classification', 'Data Protection', 'Regulatory Compliance'],
    cta: 'Find Out More',
    features: [
      'Centralised CVE Hub – One unified dashboard to view all critical and high-severity vulnerabilities across every platform.',
      "Track & Patch – We don't just list CVEs — our SOC monitors, prioritises, and helps remediate them before they turn into incidents.",
      'Auto-Enrichment & Deep Intel – Every CVE is enriched with context on affected devices, tools, networks, and users to accelerate response and decision-making.',
    ],
    imageLeft: true,
  },
]

function Products() {
  return (
    <section
      id="products"
      className="w-full px-6 py-16 text-white sm:py-20"
      style={{ backgroundColor: '#100000' }}
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex justify-center">
          <ShinyBadge>Our Products</ShinyBadge>
        </div>
        <h2 className="mt-8 text-center text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          The ACPL <span className="text-[#E41F26]">Differentiator</span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-6 text-red-50/75">
          From data classification to network defense, ACPL&apos;s product suite
          ensures visibility, compliance, and control across hybrid, cloud, and
          on-prem environments.
        </p>

        <div className="mt-16 flex flex-col gap-28">
          {products.map((product) => (
            <div
              key={product.tag}
              className="grid items-start gap-12 lg:grid-cols-2"
            >
              <div className={product.imageLeft ? '' : 'lg:order-2'}>
                <h3 className="text-2xl font-bold sm:text-3xl">
                  {product.title}
                </h3>
                <p className="mt-4 text-justify text-sm leading-6 text-red-50/75">
                  {product.description}
                </p>

                <div className="relative mt-8 h-72 sm:h-80">
                  <img
                    src={product.image}
                    alt=""
                    className="absolute left-0 top-0 w-[82%] rounded-xl border border-white/10 object-cover shadow-2xl"
                    loading="lazy"
                  />
                  <img
                    src={product.image}
                    alt=""
                    className="absolute bottom-0 right-0 w-[58%] rounded-xl border border-white/10 object-cover shadow-2xl ring-1 ring-[#E41F26]/40"
                    loading="lazy"
                  />
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {product.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-sm border border-white/30 bg-white/5 px-4 py-2 text-xs font-medium tracking-wide"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  className={`${primaryButtonClasses} mt-6 tracking-wide`}
                >
                  {product.cta}
                </button>
              </div>

              <div className={`flex flex-col gap-5 lg:pt-14 ${product.imageLeft ? '' : 'lg:order-1'}`}>
                {product.features.map((feat) => (
                  <FeatureBox key={feat} text={feat} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Products
