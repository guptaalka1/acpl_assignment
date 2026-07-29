import ShinyBadge from '../ui/ShinyBadge'

const testimonials = [
  {
    quote:
      'ACPL team is extremely well versed with the cybersecurity landscape. Their advice has allowed us to be early adopters technologies like NDR, SASE and DSPM. Their sense of urgency has allowed me to vouch for them for over a decade now.',
    name: 'John Williams',
    role: 'Lead designer',
    avatar: 'https://i.pravatar.cc/100?img=12',
  },
  {
    quote:
      'ACPL team is extremely well versed with the cybersecurity landscape. Their advice has allowed us to be early adopters technologies like NDR, SASE and DSPM. Their sense of urgency has allowed me to vouch for them for over a decade now.',
    name: 'John Williams',
    role: 'Lead designer',
    avatar: 'https://i.pravatar.cc/100?img=12',
  },
  {
    quote:
      'ACPL team is extremely well versed with the cybersecurity landscape. Their advice has allowed us to be early adopters technologies like NDR, SASE and DSPM. Their sense of urgency has allowed me to vouch for them for over a decade now.',
    name: 'John Williams',
    role: 'Lead designer',
    avatar: 'https://i.pravatar.cc/100?img=12',
  },
]

function Testimonials() {
  return (
    <section className="relative w-full overflow-hidden px-6 py-16 text-white sm:py-20">
      <div className="relative mx-auto w-full max-w-6xl">
        <div className="flex justify-center">
          <ShinyBadge>Testimonials</ShinyBadge>
        </div>

        <h2 className="mx-auto mt-8 max-w-4xl text-center text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          Trusted by Industry Leaders
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-6 text-red-50/75">
          Our customers speak for us — read how ACPL&apos;s end-to-end
          cybersecurity services deliver value, protection, and trust across
          industries and geographies.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <article
              key={`${testimonial.name}-${index}`}
              className="relative flex flex-col rounded-2xl border border-white/5 bg-[#2A0A0A]/80 p-8"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-7 w-7 fill-white/90"
                aria-hidden="true"
              >
                <path d="M7.2 18.4H0V12C0 6.8 2.6 3.2 7.8 1.2L9.2 3.6C5.8 5 4 7.4 4 11.2h3.2v7.2Zm12.8 0H13V12c0-5.2 2.6-8.8 7.8-10.8L22 3.6C18.6 5 16.8 7.4 16.8 11.2H20v7.2Z" />
              </svg>

              <p className="mt-6 flex-1 text-sm leading-6 text-red-50/90">
                {testimonial.quote}
              </p>

              <div className="mt-8 flex items-center gap-3">
                <img
                  src={testimonial.avatar}
                  alt=""
                  className="h-11 w-11 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <p className="text-sm font-semibold">{testimonial.name}</p>
                  <p className="text-xs text-red-50/55">{testimonial.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
