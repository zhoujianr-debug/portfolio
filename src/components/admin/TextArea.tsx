import { TextareaHTMLAttributes } from "react";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {}

export default function TextArea({ className = "", ...props }: TextAreaProps) {
  return (
    <textarea
      className={`w-full px-4 py-2.5 rounded-xl bg-surface-light border border-border text-text-primary placeholder-text-muted focus:outline-none focus:border-primary transition-colors resize-y ${className}`}
      {...props}
    />
  );
}
