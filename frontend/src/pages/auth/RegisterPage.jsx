import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useAsync } from '../../hooks/useAsync.js';

export default function RegisterPage() {
  const { register } = useAuth();
  const { loading, error, run } = useAsync();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [fieldError, setFieldError] = useState('');

  function handleChange(e) {
    setFieldError('');
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setFieldError('Passwords do not match.');
      return;
    }

    const names = form.name.trim().split(/\s+/);
    const firstName = names[0] || 'User';
    const lastName = names.slice(1).join(' ') || firstName;

    await run(() =>
      register({
        email: form.email.trim(),
        password: form.password,
        firstName,
        lastName,
      }),
    );
    navigate('/', { replace: true });
  }

  const inputClass =
    'mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-all focus:border-[#e11d48] focus:bg-white focus:outline-none focus:ring-4 focus:ring-rose-500/15';
  const labelClass =
    'block text-xs font-semibold uppercase tracking-wider text-slate-600';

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
            Create an account
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Join SportMarket to gear up and track orders.
          </p>

          {(error || fieldError) && (
            <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
              {fieldError || error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
            <div>
              <label htmlFor="name" className={labelClass}>
                Full name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Jane Doe"
                value={form.name}
                onChange={handleChange}
                required
                autoComplete="name"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="email" className={labelClass}>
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
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="password" className={labelClass}>
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Min. 8 characters"
                value={form.password}
                onChange={handleChange}
                required
                autoComplete="new-password"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className={labelClass}>
                Confirm password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                placeholder="••••••••"
                value={form.confirmPassword}
                onChange={handleChange}
                required
                autoComplete="new-password"
                className={inputClass}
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
              <span>Create Account</span>
            </button>
          </form>

          <p className="mt-7 border-t border-slate-100 pt-5 text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-semibold text-[#e11d48] hover:text-rose-700 hover:underline"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
