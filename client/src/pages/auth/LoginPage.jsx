import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight } from 'react-icons/fi';
import { useAuthStore } from '@/stores/auth.store';

export default function LoginPage() {
  const { login } = useAuthStore();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const loggedUser = await login(form);
      if (loggedUser.role === 'admin') navigate('/admin');
      else if (loggedUser.isOwner && loggedUser.ownerVerified) navigate('/owner');
      else navigate(state?.from || '/dashboard');
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-x flex min-h-[calc(100vh-4rem)] items-center justify-center py-12">
      <form onSubmit={submit} className="card w-full max-w-md p-8 sm:p-10">
        <div className="mb-8">
          <h1 className="text-2xl font-extrabold text-ink-900">Welcome back</h1>
          <p className="mt-1.5 text-sm text-ink-500">Sign in to continue to hamroRentals.</p>
        </div>

        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="space-y-5">
          <div>
            <label className="label">Email address</label>
            <div className="relative">
              <FiMail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" size={16} />
              <input
                className="input pl-10"
                type="email" required autoComplete="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="label">Password</label>
            <div className="relative">
              <FiLock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" size={16} />
              <input
                className="input pl-10 pr-11"
                type={showPw ? 'text' : 'password'}
                required autoComplete="current-password"
                placeholder="Enter your password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-700 p-1"
                aria-label={showPw ? 'Hide password' : 'Show password'}
              >
                {showPw ? <FiEyeOff size={17} /> : <FiEye size={17} />}
              </button>
            </div>
          </div>
        </div>

        <button type="submit" className="btn btn-primary mt-7 w-full py-2.5" disabled={loading}>
          {loading ? 'Signing in…' : 'Sign in'} <FiArrowRight size={16} />
        </button>

        <p className="mt-6 text-center text-sm text-ink-500">
          Don’t have an account?{' '}
          <Link to="/register" className="font-semibold text-brand-600 hover:text-brand-700">Sign up</Link>
        </p>
      </form>
    </div>
  );
}