import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { FiUpload, FiCheckCircle, FiClock, FiXCircle, FiShield } from 'react-icons/fi';
import { vehicleApi } from '@/services/vehicle.service';
import { useAuthStore } from '@/stores/auth.store';

export default function LicensePage() {
  const { user, refreshMe } = useAuthStore();
  const [front, setFront] = useState(null);
  const [back, setBack] = useState(null);
  const [form, setForm] = useState({ licenseNumber: '', category: '', expiryDate: '' });
  const [loading, setLoading] = useState(false);

  const { data, refetch } = useQuery({
    queryKey: ['my-license'],
    queryFn: () => vehicleApi.myLicense(),
  });

  const license = data?.license;
  const status = license?.status || user?.licenseStatus || 'none';

  // Poll until approved/rejected (only while pending)
  useEffect(() => {
    if (status !== 'pending') return;
    const id = setInterval(() => {
      refetch();
      refreshMe?.();
    }, 10_000);
    return () => clearInterval(id);
  }, [status, refetch, refreshMe]);

  const submit = async (e) => {
    e.preventDefault();
    if (!front) return toast.error('Front image is required');
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('front', front);
      if (back) fd.append('back', back);
      fd.append('licenseNumber', form.licenseNumber);
      fd.append('category', form.category);
      fd.append('expiryDate', form.expiryDate);
      await vehicleApi.submitLicense(fd);
      toast.success('License submitted for verification');
      refetch();
      refreshMe();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Submit failed');
    } finally {
      setLoading(false);
    }
  };

  const canSubmit = status === 'none' || status === 'rejected';

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold">Driving license</h1>
          <p className="mt-1 text-sm text-ink-500">
            Required for motorcycles and scooters. Bicycles don’t need one.
          </p>
        </div>
        <span className="chip bg-ink-100 text-ink-600">
          <FiShield size={12} /> {status}
        </span>
      </div>

      {status === 'approved' && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 flex items-center gap-3 text-sm text-emerald-800">
          <FiCheckCircle size={20} />
          <div>
            <p className="font-semibold">Your license is verified.</p>
            <p className="text-xs text-emerald-700">You can book motorcycles and scooters.</p>
          </div>
        </div>
      )}

      {status === 'pending' && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 flex items-center gap-3 text-sm text-amber-800">
          <FiClock size={20} />
          <div>
            <p className="font-semibold">Submitted — waiting for review.</p>
            <p className="text-xs text-amber-700">
              An owner or admin will verify your license shortly. This page updates automatically.
            </p>
          </div>
        </div>
      )}

      {status === 'rejected' && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 flex items-center gap-3 text-sm text-red-800">
          <FiXCircle size={20} />
          <div>
            <p className="font-semibold">License rejected</p>
            <p className="text-xs text-red-700">
              {license?.rejectionReason || 'Please re-submit a clear photo.'}
            </p>
          </div>
        </div>
      )}

      {!canSubmit && license && (
        <div className="card p-5 text-sm text-ink-600 space-y-1">
          <p className="font-semibold text-ink-900">Your submission</p>
          <p>Number: {license.licenseNumber}</p>
          <p>Category: {license.category}</p>
          <p>Expires: {new Date(license.expiryDate).toLocaleDateString()}</p>
        </div>
      )}

      {canSubmit && (
        <form onSubmit={submit} className="card p-6 space-y-4">
          <div>
            <label className="label">License number</label>
            <input
              className="input"
              required
              value={form.licenseNumber}
              onChange={(e) => setForm({ ...form, licenseNumber: e.target.value })}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Category</label>
              <input
                className="input"
                required
                placeholder="A / B"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              />
            </div>
            <div>
              <label className="label">Expiry date</label>
              <input
                className="input"
                type="date"
                required
                value={form.expiryDate}
                onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="label">Front image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFront(e.target.files[0])}
              className="block w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-brand-50 file:px-4 file:py-2 file:text-brand-700"
            />
          </div>

          <div>
            <label className="label">Back image (optional)</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setBack(e.target.files[0])}
              className="block w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-ink-100 file:px-4 file:py-2"
            />
          </div>

          <button className="btn btn-primary w-full" disabled={loading}>
            <FiUpload size={15} /> {loading ? 'Submitting…' : 'Submit license'}
          </button>
        </form>
      )}
    </div>
  );
}