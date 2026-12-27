import { Link } from 'react-router'

const SignupPage = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 text-slate-900 antialiased">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Sign Up</h1>
        <div className="mt-6 flex items-center justify-between text-sm">
          <Link to="/" className="font-medium text-slate-600 transition-colors hover:text-slate-900">
            &larr; Back to home
          </Link>
          <Link to="/login" className="font-medium text-slate-900 hover:underline">
            Login
          </Link>
        </div>
      </div>
    </div>
  )
}

export default SignupPage
