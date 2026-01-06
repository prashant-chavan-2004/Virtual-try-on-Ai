import React, { useState, useCallback, useRef } from 'react';

interface ImageUploaderProps {
  title: string;
  icon: React.ReactNode;
  onImageUpload: (file: File | null) => void;
  borderColor: string;
  imagePreview: string | null;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ title, icon, onImageUpload, borderColor, imagePreview }) => {
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File | null) => {
    if (file && file.type.startsWith('image/')) {
      onImageUpload(file);
    } else {
      onImageUpload(null);
    }
  }, [onImageUpload]);

  const handleDrag = useCallback((e: React.DragEvent<HTMLDivElement | HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, [handleFile]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  }, [handleFile]);

  return (
    <div className="w-full flex flex-col items-center gap-4 md:flex-1">
        <h2 className="text-xl font-bold text-slate-300">{title}</h2>
        <div className={`relative w-full aspect-[3/4] max-w-sm rounded-2xl bg-slate-800/30 p-1 border-2 border-dashed ${borderColor} ${dragActive ? 'bg-slate-700/50' : ''} transition-colors`}>
            <input
                ref={inputRef}
                type="file"
                className="hidden"
                accept="image/png, image/jpeg, image/webp"
                onChange={handleChange}
            />
            <label
                className="flex flex-col items-center justify-center w-full h-full bg-slate-900/70 rounded-[11px] cursor-pointer transition-all duration-300 ease-in-out relative overflow-hidden group"
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => inputRef.current?.click()}
            >
                {imagePreview ? (
                    <>
                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover rounded-[11px]" />
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <span className="text-white font-semibold">Change Photo</span>
                        </div>
                    </>
                ) : (
                    <div className="text-center text-slate-400 p-4">
                        {icon}
                        <p className="font-semibold mt-1">Click or drag & drop</p>
                        <p className="text-xs text-slate-500 mt-1">PNG, JPG, or WEBP</p>
                    </div>
                )}
            </label>
        </div>
    </div>
  );
};
