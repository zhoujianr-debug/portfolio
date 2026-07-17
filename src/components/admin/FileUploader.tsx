import { useState, useCallback } from "react";
import { Upload, X, FileText, File, Download, Plus } from "lucide-react";
import { Attachment } from "@/data/mockData";

interface FileUploaderProps {
  attachments: Attachment[];
  onChange: (attachments: Attachment[]) => void;
  maxSize?: number;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

function getFileIcon(type: string) {
  if (type.includes("pdf")) return <FileText className="w-5 h-5 text-red-400" />;
  if (type.includes("word") || type.includes("document")) return <FileText className="w-5 h-5 text-blue-400" />;
  return <File className="w-5 h-5 text-gray-400" />;
}

export default function FileUploader({ attachments, onChange, maxSize = 10 }: FileUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const handleFile = useCallback(async (file: File) => {
    const sizeInMB = file.size / (1024 * 1024);
    if (sizeInMB > maxSize) {
      alert(`文件大小不能超过 ${maxSize}MB`);
      return;
    }

    setIsUploading(true);
    try {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Url = reader.result as string;
        const newAttachment: Attachment = {
          id: Date.now().toString(),
          name: file.name,
          type: file.type || "application/octet-stream",
          size: file.size,
          url: base64Url,
          createdAt: new Date().toISOString().split("T")[0],
        };
        onChange([...attachments, newAttachment]);
        setIsUploading(false);
      };
      reader.readAsDataURL(file);
    } catch {
      setIsUploading(false);
      alert("文件上传失败");
    }
  }, [attachments, maxSize, onChange]);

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
    if (file) handleFile(file);
  };

  const handleClick = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.md";
    input.multiple = true;
    input.onchange = (e) => {
      const files = (e.target as HTMLInputElement).files;
      if (files) {
        Array.from(files).forEach((file) => handleFile(file));
      }
    };
    input.click();
  };

  const removeAttachment = (id: string) => {
    onChange(attachments.filter((a) => a.id !== id));
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-text-primary">附件</label>
        <span className="text-xs text-text-muted">{attachments.length} 个文件</span>
      </div>

      {attachments.length > 0 && (
        <div className="space-y-2">
          {attachments.map((attachment) => (
            <div
              key={attachment.id}
              className="flex items-center gap-3 p-3 rounded-xl bg-surface-light border border-border group"
            >
              <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center flex-shrink-0">
                {getFileIcon(attachment.type)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-text-primary truncate">{attachment.name}</p>
                <p className="text-xs text-text-muted">{formatFileSize(attachment.size)}</p>
              </div>
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <a
                  href={attachment.url}
                  download={attachment.name}
                  className="p-1.5 rounded-lg hover:bg-surface text-text-muted hover:text-primary transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Download className="w-4 h-4" />
                </a>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeAttachment(attachment.id);
                  }}
                  className="p-1.5 rounded-lg hover:bg-surface text-text-muted hover:text-red-400 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`flex items-center justify-center gap-3 p-4 rounded-xl border-2 border-dashed cursor-pointer transition-all ${
          isDragging
            ? "border-primary bg-primary/10"
            : "border-border hover:border-primary/50"
        }`}
      >
        {isUploading ? (
          <>
            <div className="w-5 h-5 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
            <span className="text-sm text-text-muted">上传中...</span>
          </>
        ) : (
          <>
            <Plus className="w-5 h-5 text-text-muted" />
            <span className="text-sm text-text-muted">点击或拖拽上传文件</span>
            <span className="text-xs text-text-muted ml-2">PDF / Word / Excel / PPT</span>
          </>
        )}
      </div>
    </div>
  );
}
