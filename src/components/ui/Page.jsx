function Page({ eyebrow, title, description, children }) {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-20 sm:py-28">
      <p className="font-semibold text-indigo-600 dark:text-indigo-400">
        {eyebrow}
      </p>
      <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl dark:text-white">
        {title}
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
        {description}
      </p>
      {children}
    </section>
  )
}

export default Page
