import { Link } from 'react-router'

const NotFoundPage = () => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
        404 - Page Not Found
      </h1>
      <Link
        to="/"
        className="mt-4 inline-block text-sm font-medium text-slate-700 transition-colors hover:text-slate-900 hover:underline"
      >
        &larr; Go back home
      </Link>
    </section>
  )
}

export default NotFoundPage
