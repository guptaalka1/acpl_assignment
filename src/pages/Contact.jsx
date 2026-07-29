import Page from '../components/ui/Page'

function Contact() {
  return (
    <Page
      eyebrow="Contact"
      title="Let’s start a conversation."
      description="Send us a message and we will get back to you soon."
    >
      <a
        href="mailto:hello@example.com"
        className="mt-8 inline-block rounded-lg border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-900 transition hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
      >
        hello@example.com
      </a>
    </Page>
  )
}

export default Contact
