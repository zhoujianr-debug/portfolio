import { ReactNode } from "react";

interface FormFieldProps {
  label: string;
  children: ReactNode;
  description?: string;
  className?: string;
}

export default function FormField({ label, children, description, className = "" }: FormFieldProps) {
  return (
    <div className={`space-y-2 ${className}`}>
      <label className="block text-sm font-medium text-text-primary">{label}</label>
      {children}
      {description && <p className="text-xs text-text-muted">{description}</p>}
    </div>
  );
}
