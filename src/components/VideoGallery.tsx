import React from 'react';
import { Upload, X, ArrowLeft } from 'lucide-react';
import { User } from '../types/auth';
import { useFileOperations } from '../hooks/useFileOperations';

interface VideoGalleryProps {
  onClose: () => void;
  user: User;
}

export function VideoGallery({ onClose, user }: VideoGalleryProps) {
  const { files: videos, isUploading, uploadFile, deleteFile } = useFileOperations({
    fileType: 'video',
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

      <h1 style={{ color: 'white', marginBottom: '20px', fontFamily: 'Space Mono, monospace' }}>Videos</h1>

      {user.isAdmin && (
        <div style={{ marginBottom: '20px' }}>
          <input
            type="file"
            accept="video/*"
            onChange={handleFileChange}
            disabled={isUploading}
            style={{ color: 'white' }}
          />
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {videos.map((video) => (
          <div key={video.id} style={{ position: 'relative' }}>
            <video controls style={{ width: '100%', height: 'auto' }}>
              <source src={video.url} />
            </video>
            {user.isAdmin && (
              <button
                onClick={() => deleteFile(video.id)}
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
