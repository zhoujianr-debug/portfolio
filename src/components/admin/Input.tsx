import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

export default function Input({ className = "", ...props }: InputProps) {
  return (
    <input
      className={`w-full px-4 py-2.5 rounded-xl bg-surface-light border border-border text-text-primary placeholder-text-muted focus:outline-none focus:border-primary transition-colors ${className}`}
      {...props}
    />
  );
}
