function FeatureBox({ text }) {
  return (
    <div className="relative rounded border border-[#E41F26]/40 p-4 text-xs leading-5 text-red-50/85">
      <span
        className="absolute -left-px -top-px h-2.5 w-2.5 border-l-2 border-t-2 border-[#E41F26]"
        aria-hidden="true"
      />
      <span
        className="absolute -bottom-px -right-px h-2.5 w-2.5 border-b-2 border-r-2 border-[#E41F26]"
        aria-hidden="true"
      />
      {text}
    </div>
  )
}

export default FeatureBox
