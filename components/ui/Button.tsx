import React, { forwardRef } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '../../lib/utils';
import { Loader2 } from 'lucide-react';

type ButtonVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost' | 'gradient' | 'glass';
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon' | 'xl';

type ButtonProps = Omit<HTMLMotionProps<"button">, "children"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  children?: React.ReactNode;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  children, 
  isLoading,
  leftIcon,
  rightIcon,
  fullWidth,
  disabled,
  ...props 
}, ref) => {
  
  const baseStyles = "relative inline-flex items-center justify-center rounded-xl font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed overflow-hidden group";
  
  const variants: Record<ButtonVariant, string> = {
    default: "bg-gray-900 text-white hover:bg-gray-800 focus:ring-gray-900 dark:bg-gray-100 dark:text-gray-900",
    primary: "bg-primary text-white hover:bg-primary-600 shadow-lg shadow-primary/25 border border-transparent",
    secondary: "bg-secondary text-white hover:bg-secondary/90 shadow-lg shadow-secondary/25 border border-transparent",
    ghost: "hover:bg-white/5 text-gray-300 hover:text-white border border-transparent",
    outline: "border border-white/10 bg-transparent hover:bg-white/5 text-gray-300 hover:border-primary/50",
    glass: "glass-effect text-white hover:bg-white/10 border-white/10 hover:border-white/20 shadow-xl",
    gradient: "bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg hover:shadow-primary/25 border-0"
  };

  const sizes: Record<ButtonSize, string> = {
    sm: "h-9 px-4 text-xs tracking-wide",
    md: "h-11 px-6 text-sm tracking-wide",
    lg: "h-14 px-8 text-base tracking-wide",
    xl: "px-9 py-4 text-xl",
    icon: "h-10 w-10 p-2"
  };

  return (
    <motion.button
      ref={ref}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={cn(baseStyles, variants[variant], sizes[size], fullWidth && "w-full", className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {/* Shine Effect for Gradient/Primary */}
      {(variant === 'gradient' || variant === 'primary') && (
        <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent z-0" />
      )}

      <span className="relative z-10 flex items-center gap-2">
        {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
        {!isLoading && leftIcon && <span>{leftIcon}</span>}
        {children}
        {!isLoading && rightIcon && <span>{rightIcon}</span>}
      </span>
    </motion.button>
  );
});

Button.displayName = 'Button';
