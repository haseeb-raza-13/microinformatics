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
          "flex h-12 w-full rounded-2xl border bg-white px-4 py-2 text-base text-ink placeholder:text-muted transition-colors",
          "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-0",
          error
            ? "border-[#ef4444] focus:ring-[#ef4444]"
            : "border-control hover:border-ink focus:border-primary",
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
