import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-white hover:bg-primary-hover focus-visible:ring-primary",
        accent:
          "bg-[#F5B800] text-[#1a1a1a] hover:bg-[#E0A600] focus-visible:ring-[#F5B800]",
        gradient:
          "bg-primary text-white hover:bg-primary-hover focus-visible:ring-primary",
        outline:
          "border-2 border-ink bg-transparent text-ink hover:bg-sand hover:border-primary focus-visible:ring-primary",
        ghost:
          "bg-transparent text-muted hover:bg-sand hover:text-ink",
        destructive:
          "bg-[#ef4444] text-white hover:bg-[#dc2626] focus-visible:ring-[#ef4444]",
        link: "bg-transparent text-primary underline-offset-4 hover:underline p-0 h-auto",
        secondary:
          "bg-sand text-ink border border-line hover:border-[#cbd5e1] hover:bg-line",
      },
      size: {
        default: "h-11 px-5 py-2",
        sm: "h-10 px-4 text-sm",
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
