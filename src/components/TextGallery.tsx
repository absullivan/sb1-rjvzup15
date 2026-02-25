import React from 'react';
import { Upload, X, ArrowLeft, NotebookText } from 'lucide-react';
import { User } from '../types/auth';
import { useFileOperations } from '../hooks/useFileOperations';

interface TextGalleryProps {
  onClose: () => void;
  user: User;
}

export function TextGallery({ onClose, user }: TextGalleryProps) {
  const { files: texts, isUploading, uploadFile, deleteFile } = useFileOperations({
    fileType: 'text',
    userId: user.id,
    isAdmin: user.isAdmin
  });

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await uploadFile(file);
  };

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
              src="/icons/noun-typewriter.svg"
              alt="Texts"
              className="h-8 w-8 mr-3"
            />
            <h1 className="text-3xl font-bold text-white font-['Space_Mono']">Texts</h1>
          </div>
        </div>
        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-6">
          <div className="relative">
            <input
              type="file"
              className="hidden"
              accept=".txt,.md"
              onChange={handleFileChange}
              disabled={isUploading}
              id="text-upload"
            />
            <label
              htmlFor="text-upload"
              className={`flex items-center justify-center px-6 py-3 border-2 border-white rounded-lg text-white hover:bg-white/10 cursor-pointer transition-colors font-['Space_Mono'] ${
                isUploading ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <Upload className="h-6 w-6 mr-2" />
              {isUploading ? 'Uploading...' : 'Add New Text'}
            </label>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {texts.map((text) => (
          <div key={text.id} className="relative group">
            <a
              href={text.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <div className="relative rounded-lg overflow-hidden bg-white/10 backdrop-blur-sm flex flex-col items-center justify-center py-12 cursor-pointer group-hover:bg-white/20 transition-colors duration-200">
                <NotebookText className="h-20 w-20 text-white/80 group-hover:text-white transition-colors duration-200" />
                {user.isAdmin && (
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      deleteFile(text.id);
                    }}
                    className="absolute top-2 right-2 p-1 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10"
                  >
                    <X className="h-5 w-5 text-white" />
                  </button>
                )}
              </div>
              <p className="mt-2 text-sm text-white font-['Space_Mono'] truncate">{text.name}</p>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
