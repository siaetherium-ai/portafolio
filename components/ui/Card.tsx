import React, { forwardRef } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '../../lib/utils';

interface CardProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children?: React.ReactNode;
  variant?: 'default' | 'glass' | 'gradient' | 'hover';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hoverEffect?: 'scale' | 'lift' | 'glow' | 'tilt' | boolean;
  interactive?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(({ 
  children, 
  className, 
  variant = 'default',
  padding = 'md',
  hoverEffect = 'lift',
  interactive = false,
  ...props 
}, ref) => {

  const variants = {
    default: "bg-surface/50 border border-white/5",
    glass: "glass-panel",
    gradient: "bg-gradient-to-br from-surface to-surfaceHighlight/50 border border-white/10",
    hover: "bg-surface/50 border border-white/10 hover:border-primary/30 transition-colors"
  };

  const paddings = {
    none: "p-0",
    sm: "p-4",
    md: "p-6",
    lg: "p-8"
  };

  const effects = {
    scale: "hover:scale-[1.02]",
    lift: "hover:-translate-y-1",
    glow: "hover:shadow-2xl hover:shadow-primary/10",
    tilt: "hover:rotate-1",
    true: "card-hover-effect",
    false: ""
  };

  // Handle boolean or string hoverEffect
  const effectClass = typeof hoverEffect === 'boolean' 
    ? (hoverEffect ? effects.true : effects.false) 
    : effects[hoverEffect];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className={cn(
        "rounded-2xl overflow-hidden relative group backdrop-blur-sm",
        variants[variant],
        paddings[padding],
        (interactive || hoverEffect) && "transition-all duration-300",
        interactive && "cursor-pointer",
        effectClass,
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      {children}
    </motion.div>
  );
});

Card.displayName = 'Card';

export const CardHeader: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={cn("p-6 pb-3", className)}>{children}</div>
);

export const CardContent: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={cn("p-6 pt-0", className)}>{children}</div>
);

export const CardFooter: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={cn("p-6 pt-0 mt-auto border-t border-white/5 bg-white/5", className)}>{children}</div>
);

export const CardTitle: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <h3 className={cn("text-2xl font-bold leading-none tracking-tight text-white", className)}>{children}</h3>
);
