import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 active:scale-[0.98] rounded-lg",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-lg",
        outline: "border border-border bg-background text-foreground hover:bg-accent hover:text-accent-foreground rounded-lg",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 rounded-lg",
        ghost: "text-foreground hover:bg-accent hover:text-accent-foreground rounded-lg",
        link: "text-foreground underline-offset-4 hover:underline",
        // Glassmorphism variants
        glass: "glass-button text-foreground hover:shadow-soft rounded-lg",
        glassDark: "glass-card-dark text-white border-white/10 hover:bg-white/10 rounded-lg",
        // Pill variants
        pill: "rounded-full bg-secondary/80 text-secondary-foreground border border-border/50 hover:bg-secondary",
        pillDark: "rounded-full bg-primary text-primary-foreground hover:bg-primary/90",
        // Epic Green pill variant matches reference image
        epicGreen: "rounded-full border border-[#9CF08B] bg-[#0B1C0B]/80 backdrop-blur-sm text-[#9CF08B] hover:bg-[#9CF08B]/10 transition-colors h-auto p-1.5 pr-6 flex items-center gap-3",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-8 text-base",
        xl: "h-14 px-10 text-lg",
        icon: "h-10 w-10",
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
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };