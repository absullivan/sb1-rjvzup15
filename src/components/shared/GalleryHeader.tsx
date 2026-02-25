import { ArrowLeft } from 'lucide-react';

interface GalleryHeaderProps {
  title: string;
  iconSrc: string;
  iconAlt: string;
  onClose: () => void;
}

export function GalleryHeader({ title, iconSrc, iconAlt, onClose }: GalleryHeaderProps) {
  return (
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
          src={iconSrc}
          alt={iconAlt}
          className="h-8 w-8 mr-3"
        />
        <h1 className="text-3xl font-bold text-white">{title}</h1>
      </div>
    </div>
  );
}
