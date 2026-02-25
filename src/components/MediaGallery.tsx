import React, { useState, useEffect } from 'react';
import { Upload, X, ArrowLeft, Play, Pause, ChevronLeft, ChevronRight } from 'lucide-react';
import { User } from '../types/auth';
import { useFileOperations } from '../hooks/useFileOperations';

interface MediaGalleryConfig {
  title: string;
  icon: string;
  fileType: 'image' | 'audio' | 'video' | 'text';
  acceptTypes: string;
  uploadLabel: string;
}

interface MediaGalleryProps {
  config: MediaGalleryConfig;
  user: User;
  onClose: () => void;
}

export function MediaGallery({ config, user, onClose }: MediaGalleryProps) {
  const { files, isLoading, isUploading, uploadFile, deleteFile } = useFileOperations({
    fileType: config.fileType,
    userId: user.id,
    isAdmin: user.isAdmin
  });

  const [playingAudio, setPlayingAudio] = useState<string | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await uploadFile(file);
  };

  const handleDelete = async (id: string) => {
    const success = await deleteFile(id);
    if (success && playingAudio === id) {
      setPlayingAudio(null);
    }
  };

  const toggleAudioPlay = (id: string) => {
    const audio = document.getElementById(`audio-${id}`) as HTMLAudioElement;

    if (playingAudio === id) {
      audio.pause();
      setPlayingAudio(null);
    } else {
      if (playingAudio) {
        const previousAudio = document.getElementById(`audio-${playingAudio}`) as HTMLAudioElement;
        previousAudio.pause();
      }
      audio.play();
      setPlayingAudio(id);
    }
  };

  const openLightbox = (index: number) => {
    setSelectedImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
  };

  const goToPrevious = () => {
    if (selectedImageIndex !== null && selectedImageIndex > 0) {
      setSelectedImageIndex(selectedImageIndex - 1);
    }
  };

  const goToNext = () => {
    if (selectedImageIndex !== null && selectedImageIndex < files.length - 1) {
      setSelectedImageIndex(selectedImageIndex + 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImageIndex === null) return;

      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        goToPrevious();
      } else if (e.key === 'ArrowRight') {
        goToNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImageIndex, files.length]);

  const renderMediaItem = (file: typeof files[0], index: number) => {
    switch (config.fileType) {
      case 'image':
        return (
          <div key={file.id} className="relative group">
            <div
              className="relative w-full rounded-lg overflow-hidden bg-gray-200 cursor-pointer"
              onClick={() => openLightbox(index)}
            >
              <img
                src={file.url}
                alt={file.caption || file.name}
                className="w-full h-auto block transform group-hover:scale-105 transition-transform duration-200"
                style={{ imageOrientation: 'none' }}
              />
              {user.isAdmin && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(file.id);
                  }}
                  className="absolute top-2 right-2 p-1 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10"
                >
                  <X className="h-5 w-5 text-white" />
                </button>
              )}
            </div>
            <p className="mt-2 text-sm text-white">{file.caption || file.name}</p>
          </div>
        );

      case 'audio':
        return (
          <div key={file.id} className="relative group bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <audio id={`audio-${file.id}`} src={file.url} />
            <div className="flex items-center justify-between">
              <button
                onClick={() => toggleAudioPlay(file.id)}
                className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
              >
                {playingAudio === file.id ? (
                  <Pause className="h-6 w-6 text-white" />
                ) : (
                  <Play className="h-6 w-6 text-white" />
                )}
              </button>
              <div className="flex-1 mx-4">
                <p className="text-white truncate">{file.name}</p>
              </div>
              {user.isAdmin && (
                <button
                  onClick={() => handleDelete(file.id)}
                  className="p-2 rounded-full hover:bg-white/10 transition-colors"
                >
                  <X className="h-5 w-5 text-white" />
                </button>
              )}
            </div>
          </div>
        );

      case 'video':
        return (
          <div key={file.id} className="relative group">
            <div className="rounded-lg overflow-hidden bg-gray-200">
              <video
                src={file.url}
                controls
                className="w-full h-auto"
              />
            </div>
            {user.isAdmin && (
              <button
                onClick={() => handleDelete(file.id)}
                className="absolute top-2 right-2 p-1 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="h-5 w-5 text-white" />
              </button>
            )}
            <p className="mt-2 text-sm text-white break-words">{file.caption || file.name}</p>
          </div>
        );

      default:
        return null;
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center">
          <p className="text-white text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={onClose}
            className="flex items-center text-white hover:text-white/80 transition-colors"
          >
            <ArrowLeft className="h-6 w-6 mr-2" />
            Back
          </button>
          <div className="flex items-center">
            <img
              src={config.icon}
              alt={config.title}
              className="h-8 w-8 mr-3"
            />
            <h1 className="text-3xl font-bold text-white font-['Space_Mono']">{config.title}</h1>
          </div>
        </div>
        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-6">
          <label className="block">
            <div className="relative">
              <input
                type="file"
                className="hidden"
                accept={config.acceptTypes}
                onChange={handleFileChange}
                disabled={isUploading}
                id={`${config.fileType}-upload`}
              />
              <label
                htmlFor={`${config.fileType}-upload`}
                className={`flex items-center justify-center px-6 py-3 border-2 border-white rounded-lg text-white hover:bg-white/10 cursor-pointer transition-colors ${
                  isUploading ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                <Upload className="h-6 w-6 mr-2" />
                {isUploading ? 'Uploading...' : config.uploadLabel}
              </label>
            </div>
          </label>
        </div>
      </div>

      <div className={
        config.fileType === 'audio'
          ? 'flex flex-col gap-4'
          : config.fileType === 'video'
          ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'
          : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'
      }>
        {files.map((file, index) => renderMediaItem(file, index))}
      </div>

      {config.fileType === 'image' && selectedImageIndex !== null && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 p-2 text-white hover:bg-white/10 rounded-full transition-colors z-10"
          >
            <X className="h-8 w-8" />
          </button>

          {selectedImageIndex > 0 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                goToPrevious();
              }}
              className="absolute left-4 p-2 text-white hover:bg-white/10 rounded-full transition-colors z-10"
            >
              <ChevronLeft className="h-8 w-8" />
            </button>
          )}

          {selectedImageIndex < files.length - 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                goToNext();
              }}
              className="absolute right-4 p-2 text-white hover:bg-white/10 rounded-full transition-colors z-10"
            >
              <ChevronRight className="h-8 w-8" />
            </button>
          )}

          <div
            className="max-w-7xl max-h-[90vh] w-full px-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={files[selectedImageIndex].url}
              alt={files[selectedImageIndex].caption || files[selectedImageIndex].name}
              className="w-full h-full object-contain"
            />
            {files[selectedImageIndex].caption && (
              <p className="text-center text-white mt-4 text-lg">
                {files[selectedImageIndex].caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
