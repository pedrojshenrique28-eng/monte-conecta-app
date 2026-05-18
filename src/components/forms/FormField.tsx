import { InputHTMLAttributes, forwardRef } from "react";

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string | null;
}

export const FormField = forwardRef<HTMLInputElement, FormFieldProps>(
  ({ label, error, className = "", ...props }, ref) => {
    const hasError = Boolean(error);
    return (
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-slate-700">{label}</label>
        <input
          ref={ref}
          {...props}
          className={`w-full rounded-xl border px-4 py-3 text-slate-900 outline-none transition focus:ring-2 focus:ring-[#1E3A8A]/30 ${
            hasError
              ? "border-red-500 focus:border-red-500"
              : "border-slate-200 focus:border-[#1E3A8A]"
          } ${className}`}
        />
        {hasError && <span className="text-xs text-red-600">{error}</span>}
      </div>
    );
  },
);
FormField.displayName = "FormField";