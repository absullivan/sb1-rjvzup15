import { X } from 'lucide-react';

interface DeleteButtonProps {
  onDelete: () => void;
  className?: string;
}

export function DeleteButton({ onDelete, className = '' }: DeleteButtonProps) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onDelete();
      }}
      className={`p-2 bg-black/70 rounded-full hover:bg-red-600 transition-opacity opacity-0 group-hover:opacity-100 z-20 ${className}`}
    >
      <X className="h-5 w-5 text-white" />
    </button>
  );
}
