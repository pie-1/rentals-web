import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { FiPlus } from 'react-icons/fi';
import { vehicleApi } from '@/services/vehicle.service';
import { useAuthStore } from '@/stores/auth.store';
import {
  emptyVehicleForm, vehicleToForm, formToFormData, formToPatchBody,
} from './ownerVehicleSchema';
import OwnerVehicleCard from './OwnerVehicleCard';
import OwnerVehicleModal from './OwnerVehicleModal';

export default function OwnerVehiclesPage() {
  const { user } = useAuthStore();
  const qc = useQueryClient();
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyVehicleForm);
  const [files, setFiles] = useState([]);

  const { data, isLoading } = useQuery({
    queryKey: ['owner-vehicles'],
    queryFn: () => vehicleApi.myVehicles(),
  });

  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ['owner-vehicles'] });
    qc.invalidateQueries({ queryKey: ['owner-stats'] });
  };

  const createMut = useMutation({
    mutationFn: (fd) => vehicleApi.createOwnerVehicle(fd),
    onSuccess: () => { toast.success('Vehicle listed'); close(); invalidate(); },
    onError: (e) => {
      const msg = e?.response?.data?.message || 'Create failed';
      const details = e?.response?.data?.details;
      toast.error(details?.length ? `${msg}: ${details[0].msg}` : msg);
    },
  });

  const deleteMut = useMutation({
    mutationFn: (id) => vehicleApi.deleteOwnerVehicle(id),
    onSuccess: () => { toast.success('Vehicle deleted'); invalidate(); },
    onError: (e) => toast.error(e?.response?.data?.message || 'Delete failed'),
  });

  const openCreate = () => { setForm(emptyVehicleForm); setFiles([]); setModal('create'); };
  const openEdit = (v) => { setForm(vehicleToForm(v)); setFiles([]); setModal('edit'); };
  const close = () => { setModal(null); setForm(emptyVehicleForm); setFiles([]); };

  const onChange = (path, value) => {
    setForm((f) => {
      const next = { ...f };
      const keys = path.split('.');
      let cur = next;
      keys.forEach((k, i) => {
        if (i === keys.length - 1) cur[k] = value;
        else { cur[k] = { ...cur[k] }; cur = cur[k]; }
      });
      return next;
    });
  };

  const submit = (e) => {
    e.preventDefault();
    if (modal === 'create') {
      createMut.mutate(formToFormData(form, files));
      return;
    }
    vehicleApi.updateOwnerVehicle(form._id, formToPatchBody(form))
      .then(() => { toast.success('Vehicle updated'); close(); invalidate(); })
      .catch((err) => toast.error(err?.response?.data?.message || 'Update failed'));
  };

  const vehicles = data?.vehicles || [];
  const rentedCount = vehicles.filter((v) => v.isCurrentlyRented).length;
  const shopPending = user?.isOwner && !user?.ownerVerified;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold">My vehicles</h2>
          <p className="mt-1 text-sm text-ink-500">
            {vehicles.length} vehicles · {rentedCount} currently rented
          </p>
        </div>
        <button onClick={openCreate} className="btn btn-primary" disabled={shopPending}>
          <FiPlus size={16} /> Add vehicle
        </button>
      </div>

      {shopPending && (
        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Your shop is awaiting admin approval. You can list vehicles once verified.
        </div>
      )}

      {isLoading && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => <div key={i} className="skeleton h-56" />)}
        </div>
      )}

      {!isLoading && vehicles.length === 0 && (
        <div className="card p-12 text-center">
          <p className="text-lg font-semibold">No vehicles yet</p>
          <p className="mt-1 text-sm text-ink-500">Add your first vehicle to start earning.</p>
          <button onClick={openCreate} className="btn btn-primary mt-5" disabled={shopPending}>
            <FiPlus size={16} /> Add vehicle
          </button>
        </div>
      )}

      {!isLoading && vehicles.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {vehicles.map((v) => (
            <OwnerVehicleCard
              key={v._id}
              vehicle={v}
              onEdit={openEdit}
              onDelete={(veh) => { if (confirm('Delete this vehicle?')) deleteMut.mutate(veh._id); }}
            />
          ))}
        </div>
      )}

      {modal && (
        <OwnerVehicleModal
          mode={modal}
          form={form}
          files={files}
          setFiles={setFiles}
          onClose={close}
          onSubmit={submit}
          onChange={onChange}
          submitting={createMut.isPending}
        />
      )}
    </div>
  );
}