import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { FiUpload, FiCheckCircle, FiClock, FiXCircle } from 'react-icons/fi';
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

  // Poll for approval only while pending
  useEffect(() => {
    if (status !== 'pending') return;
    const id = setInterval(() => {
      refreshMe?.();
      refetch();
    }, 10_000);
    return () => clearInterval(id);
  }, [status, refreshMe, refetch]);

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

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold">Driving license</h1>
        <p className="mt-1 text-sm text-ink-500">Required for motorcycles and scooters.</p>
      </div>

      {status === 'approved' && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 flex items-center gap-3 text-sm text-emerald-800">
          <FiCheckCircle size={20} /> Your license is verified. You can book motorcycles and scooters.
        </div>
      )}

      {status === 'pending' && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 flex items-center gap-3 text-sm text-amber-800">
          <FiClock size={20} /> Submitted — waiting for review.
        </div>
      )}

      {status === 'rejected' && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 flex items-center gap-3 text-sm text-red-800">
          <FiXCircle size={20} /> Rejected: {license?.rejectionReason || 'Please re-submit'}.
        </div>
      )}

      {status !== 'approved' && status !== 'pending' && (
        <form onSubmit={submit} className="card p-6 space-y-4">
          <div>
            <label className="label">License number</label>
            <input
              className="input" required
              value={form.licenseNumber}
              onChange={(e) => setForm({ ...form, licenseNumber: e.target.value })}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Category</label>
              <input
                className="input" required placeholder="A / B"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              />
            </div>
            <div>
              <label className="label">Expiry date</label>
              <input
                className="input" type="date" required
                value={form.expiryDate}
                onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="label">Front image</label>
            <input
              type="file" accept="image/*"
              onChange={(e) => setFront(e.target.files[0])}
              className="block w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-brand-50 file:px-4 file:py-2 file:text-brand-700"
            />
          </div>

          <div>
            <label className="label">Back image (optional)</label>
            <input
              type="file" accept="image/*"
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