import { SelectHTMLAttributes } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {}

export default function Select({ className = "", children, ...props }: SelectProps) {
  return (
    <select
      className={`w-full px-4 py-2.5 rounded-xl bg-surface-light border border-border text-text-primary focus:outline-none focus:border-primary transition-colors ${className}`}
      {...props}
    >
      {children}
    </select>
  );
}
