import { Upload } from 'lucide-react';

interface FileUploadBoxProps {
  inputId: string;
  accept: string;
  isUploading: boolean;
  uploadText: string;
  uploadingText?: string;
  supportedFormats?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function FileUploadBox({
  inputId,
  accept,
  isUploading,
  uploadText,
  uploadingText = 'Uploading...',
  supportedFormats,
  onChange
}: FileUploadBoxProps) {
  return (
    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-6">
      <label className="block">
        <div className="relative">
          <input
            type="file"
            className="hidden"
            accept={accept}
            onChange={onChange}
            disabled={isUploading}
            id={inputId}
          />
          <label
            htmlFor={inputId}
            className={`flex flex-col items-center justify-center px-6 py-3 border-2 border-white rounded-lg text-white hover:bg-white/10 cursor-pointer transition-colors ${
              isUploading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            <div className="flex items-center">
              <Upload className="h-6 w-6 mr-2" />
              {isUploading ? uploadingText : uploadText}
            </div>
            {supportedFormats && (
              <span className="text-xs mt-2 text-white/70">{supportedFormats}</span>
            )}
          </label>
        </div>
      </label>
    </div>
  );
}
