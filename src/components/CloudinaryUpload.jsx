import React, { useState } from 'react';
import { uploadImageToServer } from '../utils/uploadToCloudinary';
import { useAuth } from '../context/AuthContext';

const CloudinaryUpload = ({ onUploaded }) => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { authFetch } = useAuth();

  const handleFile = (e) => setFile(e.target.files[0]);

  const handleUpload = async () => {
    if (!file) return setError('Select a file first');
    setLoading(true);
    setError('');
    try {
      const result = await uploadImageToServer(file, authFetch);
      onUploaded && onUploaded(result);
    } catch (err) {
      setError(err.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <input type="file" accept="image/*" onChange={handleFile} />
      <button onClick={handleUpload} disabled={loading || !file}>
        {loading ? 'Uploading...' : 'Upload Image'}
      </button>
      {error && <div style={{ color: 'red' }}>{error}</div>}
    </div>
  );
};

export default CloudinaryUpload;
