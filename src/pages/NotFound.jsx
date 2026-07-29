import { NavLink } from 'react-router-dom'
import Page from '../components/ui/Page'

function NotFound() {
  return (
    <Page
      eyebrow="404"
      title="Page not found."
      description="The page you requested does not exist."
    >
      <NavLink
        to="/"
        className="mt-8 inline-block font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
      >
        Return home →
      </NavLink>
    </Page>
  )
}

export default NotFound
