import { NavLink } from 'react-router-dom'
import { primaryButtonClasses } from '../ui/buttonStyles'

function DemoCallToAction() {
  return (
    <section
      className="w-full px-6 py-20 text-center text-white sm:py-24"
      style={{ backgroundColor: '#3B0000' }}
    >
      <div className="mx-auto w-full max-w-3xl">
        <h2 className="text-2xl font-bold leading-snug tracking-tight sm:text-4xl">
          Ready to Leverage ACPL&rsquo;s IP Platforms
          <br className="hidden sm:block" /> for Deeper Security Insights!!
        </h2>

        <NavLink
          to="/contact"
          className={`${primaryButtonClasses} mt-8 rounded-full`}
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
    </section>
  )
}

export default DemoCallToAction
