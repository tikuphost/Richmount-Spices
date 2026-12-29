import React, { useState, useRef, useEffect, useId } from 'react';
import { 
  UploadCloud, 
  Link as LinkIcon, 
  Image as ImageIcon, 
  X, 
  Check, 
  RefreshCw, 
  FileText,
  AlertCircle,
  Eye,
  Trash2,
  Sparkles
} from 'lucide-react';

export interface ImagePreset {
  label: string;
  url: string;
}

export interface AdminImageUploadInputProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  presets?: ImagePreset[];
  placeholder?: string;
  helperText?: string;
  required?: boolean;
  className?: string;
  aspectRatioLabel?: string;
  maxSizeMB?: number;
}

export const AdminImageUploadInput: React.FC<AdminImageUploadInputProps> = ({
  label = 'Image Source',
  value,
  onChange,
  presets,
  placeholder = 'Paste an image link or choose a photo below',
  helperText,
  required = false,
  className = '',
  aspectRatioLabel,
  maxSizeMB = 5
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const uniqueId = useId();
  const inputId = `img-upload-${uniqueId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  // Determine initial mode based on value
  const isDataUrl = value && value.startsWith('data:image/');
  const [activeMode, setActiveMode] = useState<'upload' | 'url'>(isDataUrl ? 'upload' : 'url');
  
  const [dragOver, setDragOver] = useState(false);
  const [fileInfo, setFileInfo] = useState<{ name: string; size: string } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [imgLoadError, setImgLoadError] = useState(false);

  // Sync mode if value changes to data URL
  useEffect(() => {
    if (value && value.startsWith('data:image/')) {
      setActiveMode('upload');
      setImgLoadError(false);
    } else if (value && (value.startsWith('http://') || value.startsWith('https://') || value.startsWith('/'))) {
      setImgLoadError(false);
    }
  }, [value]);

  // Handle local file selection
  const processFile = (file: File) => {
    setErrorMsg(null);
    setImgLoadError(false);

    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (JPEG, PNG, WEBP, SVG, GIF).');
      return;
    }

    if (file.size > maxSizeMB * 1024 * 1024) {
      setErrorMsg(`Image size exceeds ${maxSizeMB}MB limit. Please choose a smaller image.`);
      return;
    }

    const formattedSize = file.size > 1024 * 1024
      ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
      : `${Math.round(file.size / 1024)} KB`;

    setFileInfo({
      name: file.name,
      size: formattedSize
    });

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (result) {
        onChange(result);
      }
    };
    reader.onerror = () => {
      setErrorMsg('Failed to read selected image file.');
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleClearImage = () => {
    onChange('');
    setFileInfo(null);
    setErrorMsg(null);
    setImgLoadError(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className={`space-y-2 ${className}`}>
      {/* Header with Label and Mode Switcher Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={inputId} className="block text-xs font-bold text-[#142419]">
          {label} {required && <span className="text-red-500">*</span>}
          {aspectRatioLabel && (
            <span className="text-[10px] font-normal text-stone-500 ml-1.5">
              ({aspectRatioLabel})
            </span>
          )}
        </label>

        {/* Dual Mode Switcher Tabs */}
        <div className="inline-flex items-center p-0.5 bg-[#EAEFEA] rounded-lg text-[11px] font-semibold">
          <button
            type="button"
            onClick={() => setActiveMode('upload')}
            className={`px-2.5 py-1 rounded-md transition-all flex items-center gap-1.5 cursor-pointer ${
              activeMode === 'upload'
                ? 'bg-white text-[#007832] font-bold shadow-xs'
                : 'text-[#4B6353] hover:text-[#142419]'
            }`}
          >
            <UploadCloud className="w-3.5 h-3.5" />
            <span>Upload Image File</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveMode('url')}
            className={`px-2.5 py-1 rounded-md transition-all flex items-center gap-1.5 cursor-pointer ${
              activeMode === 'url'
                ? 'bg-white text-[#007832] font-bold shadow-xs'
                : 'text-[#4B6353] hover:text-[#142419]'
            }`}
          >
            <LinkIcon className="w-3.5 h-3.5" />
            <span>Image Web URL</span>
          </button>
        </div>
      </div>

      {/* Preset Buttons (if available in URL mode) */}
      {activeMode === 'url' && presets && presets.length > 0 && (
        <div className="flex items-center gap-1.5 flex-wrap bg-[#F3F8F4] p-2 rounded-xl border border-[#DFEAE2]">
          <span className="text-[10px] font-bold text-[#007832] flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            Presets:
          </span>
          {presets.map((preset, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                onChange(preset.url);
                setImgLoadError(false);
              }}
              className={`px-2 py-0.5 text-[10px] rounded-md transition-colors cursor-pointer border ${
                value === preset.url
                  ? 'bg-[#007832] text-white border-[#007832] font-bold'
                  : 'bg-white text-stone-700 border-stone-200 hover:border-[#007832] hover:text-[#007832]'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      )}

      {/* MODE 1: FILE UPLOAD DROPZONE */}
      {activeMode === 'upload' && (
        <div className="space-y-2">
          <input
            ref={fileInputRef}
            type="file"
            id={inputId}
            accept="image/png, image/jpeg, image/jpg, image/webp, image/svg+xml, image/gif"
            onChange={handleFileChange}
            className="hidden"
          />

          {!value ? (
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-all ${
                dragOver
                  ? 'border-[#007832] bg-[#EBF3ED]'
                  : 'border-[#DFEAE2] bg-[#FBFDF9] hover:bg-[#F3F8F4] hover:border-[#007832]'
              }`}
            >
              <div className="flex flex-col items-center justify-center gap-1.5">
                <div className="w-9 h-9 rounded-full bg-[#EBF3ED] text-[#007832] flex items-center justify-center">
                  <UploadCloud className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#142419]">
                    Click to browse from device
                  </span>
                  <span className="text-xs text-[#4B6353]"> or drag and drop</span>
                </div>
                <p className="text-[10px] text-stone-400">
                  PNG, JPG, WEBP, SVG or GIF (Max {maxSizeMB}MB)
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-[#F8FAF8] border border-[#DFEAE2] rounded-xl p-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-14 h-14 rounded-lg overflow-hidden bg-stone-100 border border-stone-200 shrink-0 relative">
                  <img
                    src={value}
                    alt="Preview"
                    className="w-full h-full object-cover"
                    onError={() => setImgLoadError(true)}
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#142419] truncate">
                    {fileInfo?.name || (value.startsWith('data:image/') ? 'Custom Uploaded Image' : value.split('/').pop() || 'Selected Image')}
                  </p>
                  <div className="flex items-center gap-2 text-[11px] text-[#4B6353] mt-0.5">
                    {fileInfo?.size && <span className="font-mono">{fileInfo.size}</span>}
                    <span className="inline-flex items-center gap-1 text-[#007832] font-semibold">
                      <Check className="w-3 h-3" /> Ready
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-2.5 py-1.5 text-[11px] font-semibold text-[#007832] bg-white border border-[#DFEAE2] hover:bg-[#EBF3ED] rounded-lg transition-colors cursor-pointer flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Replace</span>
                </button>
                <button
                  type="button"
                  onClick={handleClearImage}
                  className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                  title="Remove image"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODE 2: URL INPUT FIELD */}
      {activeMode === 'url' && (
        <div className="space-y-2">
          <div className="relative">
            <input
              type="text"
              id={inputId}
              value={value.startsWith('data:image/') ? '' : value}
              onChange={(e) => {
                onChange(e.target.value);
                setImgLoadError(false);
              }}
              placeholder={placeholder}
              className="w-full pl-3 pr-8 py-2 text-xs bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832] transition-colors"
            />
            {value && !value.startsWith('data:image/') && (
              <button
                type="button"
                onClick={handleClearImage}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
                title="Clear URL"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Error Message */}
      {errorMsg && (
        <div className="flex items-center gap-1.5 text-[11px] text-red-600 bg-red-50 p-2 rounded-lg border border-red-200">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* URL Live Thumbnail Preview if active in URL mode and has value */}
      {activeMode === 'url' && value && !value.startsWith('data:image/') && (
        <div className="flex items-center gap-3 bg-[#F8FAF8] border border-[#DFEAE2] p-2.5 rounded-xl">
          <div className="w-12 h-12 rounded-lg overflow-hidden bg-stone-100 border border-stone-200 shrink-0 relative">
            {!imgLoadError ? (
              <img
                src={value}
                alt="URL Preview"
                className="w-full h-full object-cover"
                onError={() => setImgLoadError(true)}
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-stone-200 text-stone-400 text-[9px] text-center p-1">
                <ImageIcon className="w-4 h-4 text-stone-400" />
                <span>Broken</span>
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-[#142419] truncate">
              {imgLoadError ? 'Could not load image from URL' : 'Live Image Preview Connected'}
            </p>
            <p className="text-[10px] text-stone-400 truncate mt-0.5 font-mono">
              {value}
            </p>
          </div>
        </div>
      )}

      {/* Helper text if provided */}
      {helperText && (
        <p className="text-[10px] text-stone-400 mt-0.5">{helperText}</p>
      )}
    </div>
  );
};
