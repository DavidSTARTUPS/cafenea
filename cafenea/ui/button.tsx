import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

const buttonVariants = {
  base: "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-[15px] font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 disabled:pointer-events-none disabled:opacity-50 touch-target",
  variants: {
    variant: {
      default: "bg-accent text-white shadow-sm hover:bg-[#C25D34] hover:shadow-md",
      outline: "border border-accent text-accent hover:bg-accent/5",
      ghost: "text-brand-dark hover:bg-brand-dark/5",
      link: "text-accent underline-offset-4 hover:underline",
    },
    size: {
      default: "h-12 px-8 py-2",
      sm: "h-10 rounded-md px-6 text-sm",
      lg: "h-14 rounded-xl px-10 text-base",
      icon: "h-12 w-12",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
}

export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onAnimationStart' | 'onDragStart' | 'onDragEnd' | 'onDrag'> {
  variant?: keyof typeof buttonVariants.variants.variant
  size?: keyof typeof buttonVariants.variants.size
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", asChild: _asChild = false, ...props }, ref) => {
    const variantClass = buttonVariants.variants.variant[variant]
    const sizeClass = buttonVariants.variants.size[size]
    
    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(buttonVariants.base, variantClass, sizeClass, className)}
        {...props}
      >
        {props.children}
      </motion.button>
    )
  }
)
Button.displayName = "Button"

export { Button }
