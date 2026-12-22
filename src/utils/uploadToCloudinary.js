import { apiUrl } from './api';

export async function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export async function uploadImageToServer(file, authFetch) {
  if (!file) throw new Error('No file provided');

  const base64 = await fileToBase64(file);
  const fetchFn = authFetch || fetch;

  const res = await fetchFn(apiUrl('/api/uploads/image'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ image: base64 }),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Upload failed');
  return data;
}
