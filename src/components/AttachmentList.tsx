import { Download, FileText, File, Paperclip } from "lucide-react";
import { Attachment } from "@/data/mockData";

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

function getFileIcon(type: string) {
  if (type.includes("pdf")) return <FileText className="w-5 h-5 text-red-400" />;
  if (type.includes("word") || type.includes("document")) return <FileText className="w-5 h-5 text-blue-400" />;
  if (type.includes("sheet") || type.includes("excel")) return <FileText className="w-5 h-5 text-green-400" />;
  return <File className="w-5 h-5 text-gray-400" />;
}

interface AttachmentListProps {
  attachments: Attachment[];
}

export default function AttachmentList({ attachments }: AttachmentListProps) {
  if (!attachments || attachments.length === 0) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-text-secondary">
        <Paperclip className="w-4 h-4" />
        <span className="text-sm font-medium">相关文档</span>
        <span className="text-xs text-text-muted">({attachments.length})</span>
      </div>
      <div className="space-y-2">
        {attachments.map((attachment) => (
          <a
            key={attachment.id}
            href={attachment.url}
            download={attachment.name}
            className="flex items-center gap-3 p-3 rounded-xl bg-surface-light border border-border hover:border-primary/30 transition-all group"
          >
            <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center flex-shrink-0">
              {getFileIcon(attachment.type)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary group-hover:text-primary transition-colors truncate">
                {attachment.name}
              </p>
              <p className="text-xs text-text-muted">{formatFileSize(attachment.size)}</p>
            </div>
            <Download className="w-4 h-4 text-text-muted group-hover:text-primary transition-colors flex-shrink-0" />
          </a>
        ))}
      </div>
    </div>
  );
}
