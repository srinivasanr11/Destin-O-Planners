import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 overflow-hidden",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-gold-glow hover:shadow-[0_8px_30px_hsla(37,75%,63%,0.4)] hover:scale-[1.03] hover:-translate-y-0.5 active:scale-[0.98] [&_svg]:transition-transform [&_svg]:duration-300 [&:hover_svg]:translate-x-1",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 hover:scale-[1.02] hover:shadow-lg active:scale-[0.98]",
        outline: "border-2 border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground hover:scale-[1.03] hover:shadow-[0_8px_25px_hsla(37,75%,63%,0.3)] active:scale-[0.98] [&_svg]:transition-transform [&_svg]:duration-300 [&:hover_svg]:translate-x-1",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/90 hover:scale-[1.02] hover:shadow-lg active:scale-[0.98]",
        ghost: "hover:bg-accent hover:text-accent-foreground hover:scale-[1.02] active:scale-[0.98]",
        link: "text-primary underline-offset-4 hover:underline [&_svg]:transition-transform [&_svg]:duration-300 [&:hover_svg]:translate-x-1",
        gold: "bg-gradient-gold text-primary-foreground shadow-gold-glow hover:shadow-[0_8px_35px_hsla(37,75%,63%,0.5)] hover:scale-[1.04] hover:-translate-y-1 active:scale-[0.98] [&_svg]:transition-transform [&_svg]:duration-300 [&:hover_svg]:translate-x-1",
        navy: "bg-gradient-navy text-secondary-foreground hover:opacity-95 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98]",
        hero: "bg-primary text-primary-foreground shadow-gold-glow hover:shadow-[0_10px_40px_hsla(37,75%,63%,0.5)] hover:scale-[1.05] hover:-translate-y-1 active:scale-[0.98] text-base font-semibold [&_svg]:transition-transform [&_svg]:duration-300 [&:hover_svg]:translate-x-1",
        "hero-outline": "border-2 border-primary-foreground/80 bg-transparent text-primary-foreground hover:bg-primary-foreground/15 hover:border-primary-foreground hover:scale-[1.05] hover:-translate-y-1 hover:shadow-[0_10px_40px_hsla(0,0%,100%,0.2)] active:scale-[0.98] text-base font-semibold [&_svg]:transition-transform [&_svg]:duration-300 [&:hover_svg]:translate-x-1",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-12 rounded-md px-8 text-base",
        xl: "h-14 rounded-lg px-10 text-lg",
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
    const shineClass = variant === "default" || variant === "gold" || variant === "hero" || variant === "outline" 
      ? "btn-shine btn-ripple" 
      : "btn-ripple";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }), shineClass)}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
