import React, { useRef } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { ImageFile } from '../types';

interface ImageUploaderProps {
  label: string;
  subLabel?: string;
  image: ImageFile | null;
  onImageSelected: (image: ImageFile | null) => void;
  id: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ 
  label, 
  subLabel,
  image, 
  onImageSelected,
  id
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      // Extract base64 data and mime type
      const base64Data = result.split(',')[1];
      const mimeType = result.split(',')[0].split(':')[1].split(';')[0];

      onImageSelected({
        file,
        previewUrl: result,
        base64: base64Data,
        mimeType
      });
    };
    reader.readAsDataURL(file);
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onImageSelected(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      
      <div 
        onClick={() => fileInputRef.current?.click()}
        className={`
          relative group cursor-pointer 
          border-2 border-dashed rounded-xl 
          flex flex-col items-center justify-center 
          h-64 transition-all duration-200 ease-in-out
          overflow-hidden
          ${image 
            ? 'border-indigo-300 bg-indigo-50' 
            : 'border-gray-300 hover:border-indigo-400 hover:bg-gray-50'
          }
        `}
      >
        <input 
          type="file" 
          ref={fileInputRef}
          onChange={handleFileChange} 
          accept="image/*" 
          className="hidden" 
          id={id}
        />

        {image ? (
          <>
            <img 
              src={image.previewUrl} 
              alt="Preview" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center">
              <button 
                onClick={handleRemove}
                className="bg-red-500 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transform scale-90 group-hover:scale-100 transition-all shadow-lg"
              >
                <X size={20} />
              </button>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center p-6 text-center text-gray-500">
            <div className="p-4 bg-white rounded-full shadow-sm mb-3">
              <Upload size={24} className="text-indigo-500" />
            </div>
            <p className="text-sm font-semibold text-gray-900">Click to upload</p>
            <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 10MB</p>
            {subLabel && <p className="text-xs text-indigo-500 mt-4 font-medium">{subLabel}</p>}
          </div>
        )}
      </div>
    </div>
  );
};