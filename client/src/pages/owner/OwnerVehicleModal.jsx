import { useRef, useState } from 'react';
import { FiX, FiMapPin } from 'react-icons/fi';

const input = ({ label, value, onChange, type = 'text', required = false, placeholder, step }) => (
  <div>
    <label className="label">{label}</label>
    <input
      className="input"
      type={type}
      required={required}
      step={step}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
);

export default function OwnerVehicleModal({
  mode, form, files, setFiles, onClose, onSubmit, onChange, submitting,
}) {
  const fileRef = useRef();
  const [locMsg, setLocMsg] = useState('');
  const isCreate = mode === 'create';

  const onPickFiles = (e) => {
    const picked = Array.from(e.target.files || []);
    setFiles((prev) => [...prev, ...picked].slice(0, 8));
  };

  const useMyLocation = () => {
    if (!navigator.geolocation) return setLocMsg('Geolocation not supported');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        onChange('pickupLocation.lat', pos.coords.latitude);
        onChange('pickupLocation.lng', pos.coords.longitude);
        setLocMsg(`Pinned: ${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`);
      },
      () => setLocMsg('Location permission denied'),
      { enableHighAccuracy: true, timeout: 8000 },
    );
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-ink-950/60 p-4">
      <form onSubmit={onSubmit} className="card my-10 w-full max-w-2xl p-6">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-extrabold">
            {isCreate ? 'Add vehicle' : 'Edit vehicle'}
          </h2>
          <button type="button" onClick={onClose} className="rounded-lg p-2 hover:bg-ink-100">
            <FiX />
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            {input({
              label: 'Title', required: true,
              value: form.title, onChange: (v) => onChange('title', v),
            })}
          </div>

          <div>{input({ label: 'Brand', required: true, value: form.brand, onChange: (v) => onChange('brand', v) })}</div>
          <div>{input({ label: 'Model', required: true, value: form.model, onChange: (v) => onChange('model', v) })}</div>

          <div>
            <label className="label">Category</label>
            <select className="input" value={form.category} onChange={(e) => onChange('category', e.target.value)}>
              <option value="motorcycle">Motorcycle</option>
              <option value="scooter">Scooter</option>
              <option value="bicycle">Bicycle</option>
            </select>
          </div>

          <div>
            <label className="label">Fuel type</label>
            <select className="input" value={form.fuelType} onChange={(e) => onChange('fuelType', e.target.value)}>
              <option value="petrol">Petrol</option>
              <option value="electric">Electric</option>
            </select>
          </div>

          <div>{input({ label: 'Year', type: 'number', value: form.year, onChange: (v) => onChange('year', v) })}</div>
          <div>{input({ label: 'Registration no.', value: form.registrationNumber, onChange: (v) => onChange('registrationNumber', v) })}</div>

          <div>{input({ label: 'Price / hour (NPR)', type: 'number', required: true, value: form.pricing.perHour, onChange: (v) => onChange('pricing.perHour', v) })}</div>
          <div>{input({ label: 'Price / day (NPR)', type: 'number', required: true, value: form.pricing.perDay, onChange: (v) => onChange('pricing.perDay', v) })}</div>
          <div>{input({ label: 'Price / week (NPR)', type: 'number', value: form.pricing.perWeek, onChange: (v) => onChange('pricing.perWeek', v) })}</div>
          <div>{input({ label: 'Deposit (NPR)', type: 'number', value: form.deposit, onChange: (v) => onChange('deposit', v) })}</div>

          <div className="sm:col-span-2">
            <label className="label">Description</label>
            <textarea className="input min-h-[80px]" value={form.description} onChange={(e) => onChange('description', e.target.value)} />
          </div>

          <div>{input({ label: 'Pickup location name', required: true, value: form.pickupLocation.name, onChange: (v) => onChange('pickupLocation.name', v) })}</div>
          <div>{input({ label: 'District', required: true, value: form.pickupLocation.district, onChange: (v) => onChange('pickupLocation.district', v) })}</div>
          <div>{input({ label: 'Province', required: true, value: form.pickupLocation.province, onChange: (v) => onChange('pickupLocation.province', v) })}</div>
          <div>{input({ label: 'Municipality', value: form.pickupLocation.municipality, onChange: (v) => onChange('pickupLocation.municipality', v) })}</div>

          <div className="sm:col-span-2">
            <label className="label">Google Maps link (optional)</label>
            <input
              className="input"
              placeholder="https://maps.app.goo.gl/..."
              value={form.pickupLocation.mapsLink || ''}
              onChange={(e) => onChange('pickupLocation.mapsLink', e.target.value)}
            />
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <button type="button" onClick={useMyLocation} className="btn btn-outline px-3 py-1.5 text-xs">
                <FiMapPin size={13} /> Use my current location
              </button>
              {locMsg && <span className="text-xs text-ink-500">{locMsg}</span>}
            </div>
          </div>

          {isCreate && (
            <div className="sm:col-span-2">
              <label className="label">Photos (up to 8)</label>
              <input
                ref={fileRef}
                type="file" accept="image/*" multiple
                onChange={onPickFiles}
                className="block w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-brand-50 file:px-4 file:py-2 file:text-brand-700 hover:file:bg-brand-100"
              />
              {files.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {files.map((f, i) => (
                    <span key={i} className="chip bg-ink-100 text-ink-700">
                      {f.name}
                      <button type="button" onClick={() => setFiles(files.filter((_, k) => k !== i))}>
                        <FiX size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          {!isCreate && form.images?.length > 0 && (
            <div className="sm:col-span-2">
              <label className="label">Current photos</label>
              <div className="flex flex-wrap gap-2">
                {form.images.map((img, i) => (
                  <img key={i} src={img.url} alt="" className="h-16 w-24 rounded-lg object-cover ring-1 ring-ink-200" />
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="btn btn-ghost">Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {isCreate ? 'List vehicle' : 'Save changes'}
          </button>
        </div>
      </form>
    </div>
  );
}