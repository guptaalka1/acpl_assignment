import { primaryButtonClasses } from '../ui/buttonStyles'

function Footer() {
  const fieldClasses =
    'w-full border border-[#E41F26]/70 bg-transparent px-3 py-3 text-sm text-white outline-none transition placeholder:text-red-100/70 focus:border-[#E41F26] focus:ring-1 focus:ring-[#E41F26]'

  return (
    <footer className="text-white" style={{ backgroundColor: '#3B0000' }}>
      <div className="mx-auto grid max-w-7xl gap-14 px-6 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24 lg:px-10 lg:py-20">
        <div className="self-center">
          <p className="text-xs font-bold tracking-[0.2em] text-[#E41F26]">
            WE ARE HERE TO HELP YOU
          </p>
          <h2 className="mt-4 max-w-md text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Discuss Your
            <br />
            Cybersecurity
            <br />
            Challenges!
          </h2>
          <p className="mt-5 max-w-md text-base leading-6 text-red-50/80">
            Are you looking for top-quality cybersecurity solutions tailored to
            your needs? Reach out to us.
          </p>

          <div className="mt-8 space-y-5">
            <a
              href="mailto:info@acpl.com"
              className="flex w-fit items-center gap-4 transition hover:opacity-80"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-7 w-7 fill-white"
              >
                <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
              </svg>
              <span>
                <span className="block text-[10px] text-red-100/70">E-mail</span>
                <span className="text-sm font-semibold text-[#E41F26]">
                  info@acpl.com
                </span>
              </span>
            </a>

            <a
              href="tel:+61410485811"
              className="flex w-fit items-center gap-4 transition hover:opacity-80"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-7 w-7 fill-white"
              >
                <path d="m6.62 10.79 2.2-.25a1 1 0 0 1 .93.34l1.63 1.87a1 1 0 0 1 .06 1.24l-1.16 1.55a15.5 15.5 0 0 0 3.18 3.18l1.55-1.16a1 1 0 0 1 1.24.06l1.87 1.63a1 1 0 0 1 .34.93l-.25 2.2a1 1 0 0 1-1 .89C8.77 23.27.73 15.23.73 5.79a1 1 0 0 1 .89-1l2.2-.25a1 1 0 0 1 .93.34l1.63 1.87a1 1 0 0 1 .06 1.24l-1.16 1.55c.38.44.83.87 1.34 1.25Z" />
              </svg>
              <span>
                <span className="block text-[10px] text-red-100/70">
                  Phone number
                </span>
                <span className="text-sm font-semibold text-[#E41F26]">
                  +61 410 485 811
                </span>
              </span>
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-center text-3xl font-bold leading-none">
            Questions or Comments?
            <span className="block text-[#E41F26]">Get in Touch</span>
          </h2>

          <form
            className="mt-10 grid gap-4 sm:grid-cols-2"
            onSubmit={(event) => event.preventDefault()}
          >
            <input
              className={fieldClasses}
              type="text"
              name="name"
              placeholder="Your Name*"
              aria-label="Your name"
              required
            />
            <input
              className={fieldClasses}
              type="text"
              name="company"
              placeholder="Company Name*"
              aria-label="Company name"
              required
            />
            <input
              className={fieldClasses}
              type="email"
              name="email"
              placeholder="Company Email*"
              aria-label="Company email"
              required
            />
            <div className="flex">
              <select
                className={`${fieldClasses} w-20 shrink-0 border-r-0`}
                name="countryCode"
                aria-label="Country code"
                defaultValue="+61"
              >
                <option className="text-black" value="+61">
                  +61
                </option>
                <option className="text-black" value="+91">
                  +91
                </option>
                <option className="text-black" value="+1">
                  +1
                </option>
              </select>
              <input
                className={fieldClasses}
                type="tel"
                name="phone"
                placeholder="Contact Number*"
                aria-label="Contact number"
                required
              />
            </div>
            <select
              className={fieldClasses}
              name="service"
              aria-label="Preferred service area"
              defaultValue=""
              required
            >
              <option className="text-black" value="" disabled>
                Preferred Service Area*
              </option>
              <option className="text-black" value="security-assessment">
                Security Assessment
              </option>
              <option className="text-black" value="cloud-security">
                Cloud Security
              </option>
              <option className="text-black" value="consulting">
                Cybersecurity Consulting
              </option>
            </select>
            <select
              className={fieldClasses}
              name="contactMethod"
              aria-label="Preferred contact method"
              defaultValue=""
            >
              <option className="text-black" value="" disabled>
                Preferred Contact Method
              </option>
              <option className="text-black" value="email">
                Email
              </option>
              <option className="text-black" value="phone">
                Phone
              </option>
            </select>
            <textarea
              className={`${fieldClasses} min-h-28 resize-y sm:col-span-2`}
              name="description"
              placeholder="Description*"
              aria-label="Description"
              required
            />
            <div className="mt-1 text-center sm:col-span-2">
              <button
                type="submit"
                className={`${primaryButtonClasses} min-w-28 rounded-full text-xs`}
              >
                SUBMIT
              </button>
            </div>
          </form>
        </div>
      </div>
    </footer>
  )
}

export default Footer
