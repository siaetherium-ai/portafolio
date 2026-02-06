import React, { useState, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, HTMLMotionProps } from 'framer-motion'
import { cn } from '../../lib/utils'

export interface HoloCardProps extends Omit<HTMLMotionProps<"div">, "style" | "onAnimationStart" | "onDragStart" | "onDragEnd" | "onDrag"> {
  children?: React.ReactNode
  intensity?: number
  perspective?: number
  interactive?: boolean
  glowColor?: string
  className?: string
  style?: React.CSSProperties
  onClick?: React.MouseEventHandler<HTMLDivElement>
  onMouseMove?: React.MouseEventHandler<HTMLDivElement>
  onMouseEnter?: React.MouseEventHandler<HTMLDivElement>
  onMouseLeave?: React.MouseEventHandler<HTMLDivElement>
}

export const HoloCard = ({
  children,
  intensity = 10,
  perspective = 1000,
  interactive = true,
  glowColor = 'rgba(0, 219, 222, 0.15)',
  className,
  onClick,
  onMouseMove,
  onMouseEnter,
  onMouseLeave,
  style,
  ...props
}: HoloCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  
  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)
  
  const springX = useSpring(mouseX, { stiffness: 100, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 100, damping: 20 })
  
  // Transform mouse position to rotation (subtler movement)
  const rotateX = useTransform(springY, [0, 1], [intensity/2, -intensity/2])
  const rotateY = useTransform(springX, [0, 1], [-intensity/2, intensity/2])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !interactive) return
    
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    
    mouseX.set(x)
    mouseY.set(y)
    
    onMouseMove?.(e)
  }

  return (
    <motion.div
      ref={cardRef}
      className={cn(
        "relative rounded-2xl overflow-hidden",
        "bg-[#0A0A0F]/80 backdrop-blur-md", 
        "border border-white/5",
        "shadow-xl",
        className
      )}
      style={{
        perspective,
        rotateX: interactive ? rotateX : 0,
        rotateY: interactive ? rotateY : 0,
        transformStyle: 'preserve-3d',
        ...style
      }}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={(e) => {
        setIsHovered(true)
        onMouseEnter?.(e)
      }}
      onMouseLeave={(e) => {
        setIsHovered(false)
        mouseX.set(0.5)
        mouseY.set(0.5)
        onMouseLeave?.(e)
      }}
      whileHover={interactive ? { scale: 1.01, y: -5 } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      {...props}
    >
      {/* Premium Glass Reflection */}
      <div 
        className="absolute inset-0 rounded-2xl pointer-events-none z-10 opacity-20"
        style={{
            background: `linear-gradient(120deg, transparent 30%, #ffffff 50%, transparent 70%)`,
            backgroundSize: '200% 100%',
            transition: 'opacity 0.5s'
        }}
      />
      
      {/* Content Layer */}
      <div className="relative z-20 h-full">
        {children}
      </div>
      
      {/* Hover Glow Border */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none z-30"
        style={{
          boxShadow: isHovered ? `0 0 40px -10px ${glowColor}` : 'none',
          border: isHovered ? `1px solid ${glowColor?.replace('0.15', '0.3')}` : '1px solid rgba(255,255,255,0.05)'
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  )
}