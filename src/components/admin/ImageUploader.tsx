import { useState, useCallback } from "react";
import { Upload, X, Image } from "lucide-react";

interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  description?: string;
  maxSize?: number;
  accept?: string;
}

export default function ImageUploader({
  value,
  onChange,
  label,
  description,
  maxSize = 2,
  accept = "image/*",
}: ImageUploaderProps) {
  const [preview, setPreview] = useState<string | null>(value || null);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = useCallback(async (file: File) => {
    const sizeInMB = file.size / (1024 * 1024);
    if (sizeInMB > maxSize) {
      alert(`图片大小不能超过 ${maxSize}MB`);
      return;
    }

    setIsLoading(true);
    try {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Url = reader.result as string;
        setPreview(base64Url);
        onChange(base64Url);
        setIsLoading(false);
      };
      reader.readAsDataURL(file);
    } catch {
      setIsLoading(false);
      alert("图片上传失败");
    }
  }, [maxSize, onChange]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      handleFileChange(file);
    }
  };

  const handleClick = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = accept;
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        handleFileChange(file);
      }
    };
    input.click();
  };

  const handleRemove = () => {
    setPreview(null);
    onChange("");
  };

  return (
    <div className="space-y-2">
      {label && <label className="block text-sm font-medium text-text-primary">{label}</label>}
      {description && <p className="text-xs text-text-muted">{description}</p>}
      
      <div
        onClick={!preview ? handleClick : undefined}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-xl overflow-hidden transition-all ${
          isDragging
            ? "border-primary bg-primary/10"
            : preview
            ? "border-border cursor-default"
            : "border-border hover:border-primary/50 cursor-pointer"
        }`}
      >
        {preview ? (
          <div className="relative aspect-square bg-surface-light">
            <img
              src={preview}
              alt="Preview"
              className="w-full h-full object-contain"
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleRemove();
              }}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 px-6 text-text-muted">
            {isLoading ? (
              <>
                <div className="w-10 h-10 border-3 border-primary/30 border-t-primary rounded-full animate-spin mb-3" />
                <span className="text-sm">上传中...</span>
              </>
            ) : (
              <>
                <div className="w-14 h-14 rounded-full bg-surface-light flex items-center justify-center mb-4">
                  <Upload className="w-7 h-7" />
                </div>
                <p className="text-sm font-medium text-text-secondary">点击或拖拽上传图片</p>
                <p className="text-xs mt-1">支持 JPG、PNG、GIF，最大 {maxSize}MB</p>
              </>
            )}
          </div>
        )}
        
        {!preview && (
          <input
            type="file"
            accept={accept}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFileChange(file);
            }}
            className="hidden"
          />
        )}
      </div>
    </div>
  );
}
