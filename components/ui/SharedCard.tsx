import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import { Card, CardContent, CardFooter, CardHeader } from './Card';

interface SharedCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'interactive' | 'flat';
  gradient?: boolean;
  onClick?: () => void;
}

export const SharedCard: React.FC<SharedCardProps> = ({ 
  children, 
  className, 
  variant = 'default',
  gradient = false,
  onClick
}) => {
  return (
    <motion.div
      whileHover={variant === 'interactive' ? { y: -5, scale: 1.01 } : {}}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn("h-full", onClick && "cursor-pointer")}
      onClick={onClick}
    >
      <Card className={cn(
        "h-full border-white/5 bg-surface/50 backdrop-blur-sm overflow-hidden flex flex-col",
        variant === 'interactive' && "hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300",
        className
      )}>
        {gradient && (
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent-emerald opacity-70" />
        )}
        {children}
      </Card>
    </motion.div>
  );
};

export { CardContent, CardFooter, CardHeader };