import cloudinary from '../config/cloudinary.js';

export function uploadBuffer(buffer, { folder, resourceType = 'image' }) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: resourceType },
      (err, result) => (err ? reject(err) : resolve(result)),
    );
    stream.end(buffer);
  });
}

export async function uploadVehicleImages(files, ownerId) {
  if (!files?.length) return [];
  const results = await Promise.all(
    files.map((f) =>
      uploadBuffer(f.buffer, { folder: `hamroRentals/vehicles/${ownerId}` }),
    ),
  );
  return results.map((r) => ({ url: r.secure_url, publicId: r.public_id }));
}

export async function uploadPrivateDoc(buffer, folder) {
  const result = await uploadBuffer(buffer, {
    folder,
    resourceType: 'image',
  });
  // store public id; fetch via signed URL when needed (never exposed directly)
  return { url: result.secure_url, publicId: result.public_id };
}

export async function destroyAsset(publicId, resourceType = 'image') {
  return cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
}

export function signedUrl(publicId, { expiresInSeconds = 300 } = {}) {
  return cloudinary.url(publicId, {
    type: 'private',
    sign_url: true,
    expires_at: Math.floor(Date.now() / 1000) + expiresInSeconds,
    secure: true,
  });
}