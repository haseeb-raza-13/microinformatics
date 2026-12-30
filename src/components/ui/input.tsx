import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-lg border bg-white px-3 py-2 text-sm text-[#0f172a] placeholder:text-[#94a3b8] transition-colors",
          "focus:outline-none focus:ring-2 focus:ring-[#D44500] focus:ring-offset-0",
          error
            ? "border-[#ef4444] focus:ring-[#ef4444]"
            : "border-[#e2e8f0] hover:border-[#cbd5e1] focus:border-[#D44500]",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
