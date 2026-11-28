import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useAsync } from '../../hooks/useAsync.js';

export default function LoginPage() {
  const { login } = useAuth();
  const { loading, error, run } = useAsync();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname ?? '/';

  const [form, setForm] = useState({ email: '', password: '' });

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await run(() => login(form.email, form.password));
    navigate(from, { replace: true });
  }

  return (
    <div className="min-h-[calc(100vh-110px)] flex items-center justify-center px-4 py-12 bg-[linear-gradient(135deg,#e11d48_49.9%,#0f172a_50.1%)]">
      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-15px_rgba(15,23,42,0.45)] ring-1 ring-slate-900/5">
        <div className="h-1.5 w-full bg-gradient-to-r from-[#e11d48] via-rose-500 to-[#0f172a]" />

        <div className="p-8 sm:p-10">
          {/* Brand Badge & Wordmark */}
          <Link to="/" className="inline-flex items-center gap-2.5 mb-6">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#e11d48] to-[#0f172a] text-xs font-extrabold tracking-tight text-white shadow-sm">
              SM
            </span>
            <span className="text-xl font-extrabold tracking-tight text-slate-900">
              Sport<span className="text-[#e11d48]">Market</span>
            </span>
          </Link>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Welcome back
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Log in to your account to continue.
          </p>

          {error && (
            <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
              >
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
                autoComplete="email"
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-all focus:border-[#e11d48] focus:bg-white focus:outline-none focus:ring-4 focus:ring-rose-500/15"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-xs font-semibold uppercase tracking-wider text-slate-600"
                >
                  Password
                </label>
                <a
                  href="#forgot-password"
                  onClick={(e) => e.preventDefault()}
                  className="text-xs font-semibold text-[#e11d48] hover:text-rose-700 hover:underline transition-colors"
                >
                  Forgot password?
                </a>
              </div>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                required
                autoComplete="current-password"
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-all focus:border-[#e11d48] focus:bg-white focus:outline-none focus:ring-4 focus:ring-rose-500/15"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#e11d48] to-rose-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-600/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-rose-600/30 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              {loading && (
                <span className="size-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              )}
              <span>Log In</span>
            </button>
          </form>

          <p className="mt-7 border-t border-slate-100 pt-5 text-center text-sm text-slate-500">
            Don&apos;t have an account?{' '}
            <Link
              to="/register"
              className="font-semibold text-[#e11d48] hover:text-rose-700 hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
