import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-[#D44500]/10 text-[#D44500] border border-[#D44500]/30",
        secondary: "bg-[#f1f5f9] text-[#64748b] border border-[#e2e8f0]",
        accent: "bg-[#F07000]/10 text-[#F07000] border border-[#F07000]/30",
        success: "bg-[#10b981]/10 text-[#059669] border border-[#10b981]/30",
        warning: "bg-[#f59e0b]/10 text-[#d97706] border border-[#f59e0b]/30",
        destructive: "bg-[#ef4444]/10 text-[#dc2626] border border-[#ef4444]/30",
        outline: "border border-[#e2e8f0] text-[#64748b]",
        // Course categories
        data_science: "bg-blue-50 text-blue-700 border border-blue-200",
        ai: "bg-purple-50 text-purple-700 border border-purple-200",
        bioinformatics: "bg-green-50 text-green-700 border border-green-200",
        research: "bg-orange-50 text-orange-700 border border-orange-200",
        // Course levels
        beginner: "bg-emerald-50 text-emerald-700 border border-emerald-200",
        intermediate: "bg-yellow-50 text-yellow-700 border border-yellow-200",
        advanced: "bg-red-50 text-red-700 border border-red-200",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
