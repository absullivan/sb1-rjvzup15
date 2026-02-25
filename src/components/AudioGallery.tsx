import React from 'react';
import { Upload, X, ArrowLeft } from 'lucide-react';
import { User } from '../types/auth';
import { useFileOperations } from '../hooks/useFileOperations';

interface AudioGalleryProps {
  onClose: () => void;
  user: User;
}

export function AudioGallery({ onClose, user }: AudioGalleryProps) {
  const { files: audioFiles, isUploading, uploadFile, deleteFile } = useFileOperations({
    fileType: 'audio',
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

      <h1 style={{ color: 'white', marginBottom: '20px', fontFamily: 'Space Mono, monospace' }}>Audio</h1>

      {user.isAdmin && (
        <div style={{ marginBottom: '20px' }}>
          <input
            type="file"
            accept="audio/*"
            onChange={handleFileChange}
            disabled={isUploading}
            style={{ color: 'white' }}
          />
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {audioFiles.map((audio) => (
          <div key={audio.id} style={{ background: 'rgba(255,255,255,0.1)', padding: '15px', borderRadius: '5px', position: 'relative' }}>
            <p style={{ color: 'white', marginBottom: '10px', fontFamily: 'Space Mono, monospace' }}>{audio.name}</p>
            <audio controls style={{ width: '100%' }}>
              <source src={audio.url} />
            </audio>
            {user.isAdmin && (
              <button
                onClick={() => deleteFile(audio.id)}
                style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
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
