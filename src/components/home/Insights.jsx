import ShinyBadge from '../ui/ShinyBadge'

const featuredInsight = {
  readTime: '20 MINS READ',
  title: 'BCCL Embraces Advanced Security',
  excerpt:
    'As BCCL looked to the future, it recognised the need for a critical evolution to revitalise its ageing IT infrastructure, which had become a bottleneck to its operational agility and security.',
  date: 'Jan 12, 2022',
  image: 'https://picsum.photos/seed/bccl-desk/800/500',
}

const insights = [
  {
    readTime: '10 MINS READ',
    title: 'BCCL',
    date: 'Apr 8, 2022',
    image: 'https://picsum.photos/seed/cyber-lock/300/220',
  },
  {
    readTime: '10 MINS READ',
    title: 'AttackFence NDR',
    date: 'Apr 8, 2022',
    image: 'https://picsum.photos/seed/attackfence/300/220',
  },
  {
    readTime: '10 MINS READ',
    title: 'Klassify',
    date: 'Apr 8, 2022',
    image: 'https://picsum.photos/seed/klassify/300/220',
  },
]

function Insights() {
  const cardClasses =
    'overflow-hidden rounded-2xl border border-[#E41F26]/45 bg-[#4A0A0A]/60 transition hover:border-[#E41F26]'

  return (
    <section
      id="insights"
      className="w-full px-6 py-16 text-white sm:py-20"
      style={{ backgroundColor: '#2B0505' }}
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex justify-center">
          <ShinyBadge>Resources</ShinyBadge>
        </div>

        <h2 className="mx-auto mt-8 max-w-4xl text-center text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          Insights That Drive Security{' '}
          <span className="text-[#E41F26]">Forward</span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-6 text-red-50/75">
          Explore ACPL&apos;s expert-led whitepapers, reports, and playbooks
          designed to help CISOs, CIOs, and security leaders make informed,
          strategic decisions in a complex threat landscape.
        </p>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <article className={`${cardClasses} p-4`}>
            <img
              src={featuredInsight.image}
              alt=""
              className="h-64 w-full rounded-xl object-cover sm:h-72"
              loading="lazy"
            />
            <div className="px-1 pt-5">
              <p className="text-xs font-semibold text-[#E41F26]">
                {featuredInsight.readTime}
              </p>
              <h3 className="mt-3 text-xl font-bold">
                {featuredInsight.title}
              </h3>
              <p className="mt-3 text-xs leading-5 text-red-50/70">
                {featuredInsight.excerpt}
              </p>
              <p className="mt-6 pb-1 text-xs text-red-50/50">
                {featuredInsight.date}
              </p>
            </div>
          </article>

          <div className="flex flex-col gap-6">
            {insights.map((insight) => (
              <article
                key={insight.title}
                className={`${cardClasses} flex flex-1 items-center gap-5 p-4`}
              >
                <img
                  src={insight.image}
                  alt=""
                  className="h-24 w-32 shrink-0 rounded-lg object-cover sm:h-28 sm:w-36"
                  loading="lazy"
                />
                <div>
                  <p className="text-xs font-semibold text-[#E41F26]">
                    {insight.readTime}
                  </p>
                  <h3 className="mt-2 text-lg font-bold">{insight.title}</h3>
                  <p className="mt-2 text-xs text-red-50/50">{insight.date}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Insights
