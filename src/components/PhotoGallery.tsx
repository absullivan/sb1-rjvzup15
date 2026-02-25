import React, { useState } from 'react';
import { Upload, X, ArrowLeft } from 'lucide-react';
import { User } from '../types/auth';
import { useFileOperations } from '../hooks/useFileOperations';

interface PhotoGalleryProps {
  onClose: () => void;
  user: User;
}

export function PhotoGallery({ onClose, user }: PhotoGalleryProps) {
  const { files: photos, isUploading, uploadFile, deleteFile } = useFileOperations({
    fileType: 'image',
    userId: user.id,
    isAdmin: user.isAdmin
  });

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await uploadFile(file);
  };

  return (
    <div style={{ padding: '20px' }}>
      <button
        onClick={onClose}
        style={{
          display: 'flex',
          alignItems: 'center',
          background: 'none',
          border: 'none',
          color: 'white',
          cursor: 'pointer',
          fontSize: '16px',
          marginBottom: '20px',
          fontFamily: 'Space Mono, monospace'
        }}
      >
        <ArrowLeft style={{ marginRight: '8px' }} />
        Back
      </button>

      <h1 style={{ color: 'white', marginBottom: '20px', fontFamily: 'Space Mono, monospace' }}>Photos</h1>

      {user.isAdmin && (
        <div style={{ marginBottom: '20px' }}>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            disabled={isUploading}
            style={{ color: 'white' }}
          />
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
        {photos.map((photo) => (
          <div key={photo.id} style={{ position: 'relative' }}>
            <img
              src={photo.url}
              alt={photo.name}
              style={{ width: '100%', height: 'auto', display: 'block', imageOrientation: 'none' }}
            />
            {user.isAdmin && (
              <button
                onClick={() => deleteFile(photo.id)}
                style={{
                  position: 'absolute',
                  top: '5px',
                  right: '5px',
                  background: 'rgba(0,0,0,0.5)',
                  border: 'none',
                  color: 'white',
                  padding: '5px',
                  cursor: 'pointer',
                  borderRadius: '3px'
                }}
              >
                <X size={16} />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
