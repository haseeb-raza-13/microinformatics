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
          "flex min-h-[80px] w-full rounded-2xl border bg-white px-4 py-3 text-base text-ink placeholder:text-muted transition-colors resize-none",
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
Textarea.displayName = "Textarea";

export { Textarea };
