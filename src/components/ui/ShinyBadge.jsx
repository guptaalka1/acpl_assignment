function ShinyBadge({ children }) {
  return (
    <span className="relative inline-flex overflow-hidden rounded-full p-px">
      <span
        className="absolute inset-[-200%] animate-[spin_2.5s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0%,transparent_72%,rgba(255,255,255,0.15)_80%,#ffffff_88%,rgba(255,255,255,0.15)_94%,transparent_100%)]"
        aria-hidden="true"
      />
      <span
        className="relative inline-flex items-center gap-2 rounded-full px-6 py-2 text-xs font-bold text-[#FFCCCE]"
        style={{
          background:
            'linear-gradient(90deg, #6D0005 0%, #8F0208 55%, #E41F26 100%)',
        }}
      >
        {children}
      </span>
    </span>
  )
}

export default ShinyBadge
