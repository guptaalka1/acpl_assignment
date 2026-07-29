import { NavLink } from 'react-router-dom'

function AcplLogo({ className = '' }) {
  return (
    <NavLink to="/" className={`inline-flex items-center gap-2 ${className}`}>
      <svg
        viewBox="0 0 28 28"
        className="h-7 w-7 text-[#E41F26]"
        fill="currentColor"
        aria-hidden="true"
      >
        <circle cx="14" cy="5" r="3" />
        <path d="M8 11c2.5-2 9.5-2 12 0l-1.5 2.5c-1.5-1-7.5-1-9 0L8 11Zm1 4.5 2 10h2l1.2-6h.6l1.2 6h2l2-10H9Z" />
        <path d="M4 16.5 9.5 13l1.2 2-5.7 3.8L4 16.5Zm20 0L18.5 13l-1.2 2 5.7 3.8 1-2.3Z" />
      </svg>
      <span className="text-2xl font-semibold lowercase tracking-tight text-[#E41F26]">
        acpl
      </span>
    </NavLink>
  )
}

export default AcplLogo
