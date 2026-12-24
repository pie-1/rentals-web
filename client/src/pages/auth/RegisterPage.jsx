import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FiUser, FiMail, FiLock, FiPhone, FiEye, FiEyeOff, FiArrowRight,
  FiMapPin, FiBriefcase,
} from 'react-icons/fi';
import { useAuthStore } from '@/stores/auth.store';

export default function RegisterPage() {
  const { register } = useAuthStore();
  const navigate = useNavigate();
  const [tab, setTab] = useState('customer');
const [form, setForm] = useState({
  name: '', email: '', phone: '', password: '',
  shopName: '', shopPhone: '', shopProvince: '', shopDistrict: '',
  shopMapsLink: '', shopDescription: '',
});
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const payload = {
        name: form.name,
        email: form.email,
        password: form.password,
        phone: form.phone || undefined,
        accountType: tab,
      };
      if (tab === 'owner') {
        Object.assign(payload, {
          shopName: form.shopName,
          shopPhone: form.shopPhone,
          shopProvince: form.shopProvince,
          shopDistrict: form.shopDistrict,
          shopDescription: form.shopDescription,
          shopMapsLink: form.shopMapsLink,
        });
      }
      await register(payload);
      navigate(tab === 'owner' ? '/owner' : '/dashboard');
    } catch (err) {
      const msg = err?.response?.data?.message || 'Registration failed';
      const details = err?.response?.data?.details;
      setError(details?.length ? `${msg}: ${details[0].msg}` : msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-x flex min-h-[calc(100vh-4rem)] items-center justify-center py-12">
      <form onSubmit={submit} className="card w-full max-w-lg p-8 sm:p-10">
        <h1 className="text-2xl font-extrabold">Create your account</h1>
        <p className="mt-1.5 text-sm text-ink-500">Pick how you’ll use hamroRentals.</p>

        {/* Tabs */}
        <div className="mt-6 grid grid-cols-2 gap-2 rounded-xl bg-ink-100 p-1">
          {[
            { key: 'customer', label: 'I want to rent', Icon: FiUser },
            { key: 'owner', label: 'I have vehicles', Icon: FiBriefcase },
          ].map(({ key, label, Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition ${
                tab === key ? 'bg-white text-brand-700 shadow-card' : 'text-ink-500 hover:text-ink-700'
              }`}
            >
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>

        {error && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="mt-6 space-y-5">
          <div>
            <label className="label">Full name</label>
            <div className="relative">
              <FiUser className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" size={16} />
              <input className="input pl-10" required value={form.name} onChange={(e) => set('name', e.target.value)} />
            </div>
          </div>
          <div>
            <label className="label">Email address</label>
            <div className="relative">
              <FiMail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" size={16} />
              <input className="input pl-10" type="email" required value={form.email} onChange={(e) => set('email', e.target.value)} />
            </div>
          </div>
          <div>
            <label className="label">Phone number <span className="text-ink-400 font-normal">(optional)</span></label>
            <div className="relative">
              <FiPhone className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" size={16} />
              <input className="input pl-10" type="tel" placeholder="+9779800000000" value={form.phone} onChange={(e) => set('phone', e.target.value)} />
            </div>
          </div>
          <div>
            <label className="label">Password</label>
            <div className="relative">
              <FiLock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" size={16} />
              <input className="input pl-10 pr-11" type={showPw ? 'text' : 'password'} required minLength={8}
                value={form.password} onChange={(e) => set('password', e.target.value)} />
              <button type="button" onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-700 p-1">
                {showPw ? <FiEyeOff size={17} /> : <FiEye size={17} />}
              </button>
            </div>
          </div>

          {/* Owner-specific */}
          {tab === 'owner' && (
            <div className="rounded-2xl border border-brand-100 bg-brand-50/40 p-5 space-y-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-brand-800">
                <FiBriefcase size={15} /> Shop / rental center details
              </p>
              <div>
                <label className="label">Shop name</label>
                <input className="input" required value={form.shopName} onChange={(e) => set('shopName', e.target.value)} />
              </div>
              <div>
                <label className="label">Shop phone</label>
                <input className="input" required placeholder="+9779800000000" value={form.shopPhone} onChange={(e) => set('shopPhone', e.target.value)} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label">Province</label>
                  <input className="input" required placeholder="Bagmati" value={form.shopProvince} onChange={(e) => set('shopProvince', e.target.value)} />
                </div>
                <div>
                  <label className="label">District</label>
                  <input className="input" required placeholder="Kathmandu" value={form.shopDistrict} onChange={(e) => set('shopDistrict', e.target.value)} />
                </div>
              </div>

              <div>
  <label className="label">Google Maps link <span className="text-ink-400 font-normal">(optional)</span></label>
  <input
    className="input"
    placeholder="https://maps.app.goo.gl/..."
    value={form.shopMapsLink}
    onChange={(e) => set('shopMapsLink', e.target.value)}
  />
  <p className="mt-1 text-xs text-ink-400">
    Open Google Maps → share → copy link. We'll show this pin to customers.
  </p>
</div>
              <div>
                <label className="label">Description <span className="text-ink-400 font-normal">(optional)</span></label>
                <textarea className="input min-h-[70px]" value={form.shopDescription} onChange={(e) => set('shopDescription', e.target.value)} />
              </div>
              <p className="flex items-start gap-2 text-xs text-ink-500">
                <FiMapPin size={14} className="mt-0.5 shrink-0" />
                An admin will review your shop details before you can list vehicles.
              </p>
            </div>
          )}
        </div>

        <button type="submit" className="btn btn-primary mt-7 w-full py-2.5" disabled={loading}>
          {loading ? 'Creating account…' : tab === 'owner' ? 'Create owner account' : 'Create account'} <FiArrowRight size={16} />
        </button>

        <p className="mt-6 text-center text-sm text-ink-500">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-brand-600 hover:text-brand-700">Sign in</Link>
        </p>
      </form>
    </div>
  );
}