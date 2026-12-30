import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-[#D44500] text-white hover:bg-[#B83C00] focus-visible:ring-[#D44500] shadow-lg shadow-orange-500/20",
        accent:
          "bg-[#F5B800] text-[#1a1a1a] hover:bg-[#E0A600] focus-visible:ring-[#F5B800]",
        gradient:
          "bg-gradient-to-r from-[#D44500] to-[#F5B800] text-white hover:opacity-90 focus-visible:ring-[#D44500] shadow-lg",
        outline:
          "border border-[#e2e8f0] bg-transparent text-[#0f172a] hover:bg-[#f1f5f9] hover:border-[#D44500] focus-visible:ring-[#D44500]",
        ghost:
          "bg-transparent text-[#64748b] hover:bg-[#f1f5f9] hover:text-[#0f172a]",
        destructive:
          "bg-[#ef4444] text-white hover:bg-[#dc2626] focus-visible:ring-[#ef4444]",
        link: "bg-transparent text-[#D44500] underline-offset-4 hover:underline p-0 h-auto",
        secondary:
          "bg-[#f1f5f9] text-[#0f172a] border border-[#e2e8f0] hover:border-[#cbd5e1] hover:bg-[#e2e8f0]",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-8 px-3 text-xs",
        lg: "h-12 px-8 text-base",
        xl: "h-14 px-10 text-lg",
        icon: "h-10 w-10 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
