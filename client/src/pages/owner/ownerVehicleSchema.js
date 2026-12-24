export const emptyVehicleForm = {
  title: '', brand: '', model: '', year: '',
  category: 'motorcycle', fuelType: 'petrol',
  description: '', registrationNumber: '',
  pricing: { perHour: '', perDay: '', perWeek: '' },
  deposit: '',
  pickupLocation: {
    name: '', district: '', province: '', municipality: '',
    address: '', mapsLink: '', lat: '', lng: '',
  },
};

export const vehicleToForm = (v) => ({
  ...v,
  pickupLocation: {
    name: v.pickupLocation?.name || '',
    district: v.pickupLocation?.district || '',
    province: v.pickupLocation?.province || '',
    municipality: v.pickupLocation?.municipality || '',
    address: v.pickupLocation?.address || '',
    mapsLink: v.pickupLocation?.mapsLink || '',
    lat: v.pickupLocation?.lat ?? '',
    lng: v.pickupLocation?.lng ?? '',
  },
  pricing: {
    perHour: v.pricing?.perHour ?? '',
    perDay: v.pricing?.perDay ?? '',
    perWeek: v.pricing?.perWeek ?? '',
  },
  deposit: v.deposit ?? '',
  _id: v._id,
  images: v.images,
});

export const formToFormData = (form, files) => {
  const fd = new FormData();
  const add = (k, v) => {
    if (v !== '' && v !== undefined && v !== null) fd.append(k, v);
  };
  add('title', form.title);
  add('brand', form.brand);
  add('model', form.model);
  add('year', form.year);
  add('category', form.category);
  add('fuelType', form.fuelType);
  add('description', form.description);
  add('registrationNumber', form.registrationNumber);

  add('pricing.perHour', form.pricing.perHour);
  add('pricing.perDay', form.pricing.perDay);
  add('pricing.perWeek', form.pricing.perWeek);
  add('deposit', form.deposit);

  add('pickupLocation.name', form.pickupLocation.name);
  add('pickupLocation.district', form.pickupLocation.district);
  add('pickupLocation.province', form.pickupLocation.province);
  add('pickupLocation.municipality', form.pickupLocation.municipality);
  add('pickupLocation.address', form.pickupLocation.address);
  add('pickupLocation.mapsLink', form.pickupLocation.mapsLink);
  add('pickupLocation.lat', form.pickupLocation.lat);
  add('pickupLocation.lng', form.pickupLocation.lng);

  files.forEach((f) => fd.append('images', f));
  return fd;
};

export const formToPatchBody = (form) => ({
  title: form.title,
  brand: form.brand,
  model: form.model,
  year: form.year ? Number(form.year) : undefined,
  category: form.category,
  fuelType: form.fuelType,
  description: form.description,
  registrationNumber: form.registrationNumber,
  pricing: {
    perHour: Number(form.pricing.perHour),
    perDay: Number(form.pricing.perDay),
    perWeek: form.pricing.perWeek ? Number(form.pricing.perWeek) : undefined,
  },
  deposit: Number(form.deposit) || 0,
  pickupLocation: {
    ...form.pickupLocation,
    lat: form.pickupLocation.lat ? Number(form.pickupLocation.lat) : undefined,
    lng: form.pickupLocation.lng ? Number(form.pickupLocation.lng) : undefined,
  },
});