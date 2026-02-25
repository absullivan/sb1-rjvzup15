import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { FileRecord } from '../../types/auth';

interface PhotoLightboxProps {
  photos: FileRecord[];
  currentIndex: number;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export function PhotoLightbox({ photos, currentIndex, onClose, onPrevious, onNext }: PhotoLightboxProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onPrevious();
      } else if (e.key === 'ArrowRight') {
        onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onPrevious, onNext]);

  const currentPhoto = photos[currentIndex];

  return (
    <div className="fixed inset-0 bg-black/95 z-50 flex flex-col">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 text-white hover:bg-white/10 rounded-full transition-colors z-20"
      >
        <X className="h-8 w-8" />
      </button>

      {currentIndex > 0 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPrevious();
          }}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 text-white hover:bg-white/10 rounded-full transition-colors z-20"
        >
          <ChevronLeft className="h-8 w-8" />
        </button>
      )}

      {currentIndex < photos.length - 1 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-white hover:bg-white/10 rounded-full transition-colors z-20"
        >
          <ChevronRight className="h-8 w-8" />
        </button>
      )}

      <div
        className="flex-1 overflow-auto p-4 md:p-8 pt-16 md:pt-20 photo-lightbox-scroll"
        onClick={onClose}
      >
        <div
          className="inline-block min-w-full"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={currentPhoto.url}
            alt={currentPhoto.caption || currentPhoto.name}
            className="block mx-auto cursor-default"
            style={{
              maxWidth: 'none',
              width: 'auto',
              height: 'auto'
            }}
          />
          {currentPhoto.caption && (
            <p className="text-center text-white mt-4 mb-4 text-lg px-4">
              {currentPhoto.caption}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
