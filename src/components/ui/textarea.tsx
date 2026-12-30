import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[80px] w-full rounded-lg border bg-white px-3 py-2 text-sm text-[#0f172a] placeholder:text-[#94a3b8] transition-colors resize-none",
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
Textarea.displayName = "Textarea";

export { Textarea };
