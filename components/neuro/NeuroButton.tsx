import React, { useState, useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/utils'

interface NeuroButtonProps {
  children?: React.ReactNode
  variant?: 'quantum' | 'hologram' | 'cyber' | 'neural'
  size?: 'nano' | 'micro' | 'normal' | 'mega'
  intelligence?: 'reactive' | 'predictive' | 'adaptive'
  disabled?: boolean
  loading?: boolean
  onClick?: () => void
  className?: string
  fullWidth?: boolean
}

export const NeuroButton = ({
  children,
  variant = 'quantum',
  size = 'normal',
  intelligence = 'reactive',
  disabled = false,
  loading = false,
  onClick,
  className,
  fullWidth
}: NeuroButtonProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [particles, setParticles] = useState<Array<{x: number, y: number, id: number}>>([])
  const [isThinking, setIsThinking] = useState(false)
  const cursorX = useMotionValue(0)
  const cursorY = useMotionValue(0)
  const springX = useSpring(cursorX, { stiffness: 150, damping: 15 })
  const springY = useSpring(cursorY, { stiffness: 150, damping: 15 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!buttonRef.current) return
      
      const rect = buttonRef.current.getBoundingClientRect()
      // Only track if close to button for performance
      if (Math.abs(e.clientX - (rect.left + rect.width/2)) > 300) return;

      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      
      cursorX.set(x)
      cursorY.set(y)

      if (intelligence === 'predictive' && Math.random() > 0.9) {
        setParticles(prev => [
          ...prev.slice(-10),
          { x, y, id: Date.now() }
        ])
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [intelligence, cursorX, cursorY])

  const variants = {
    quantum: 'bg-gradient-to-br from-cyan-500 to-purple-600 shadow-[0_0_30px_rgba(0,219,222,0.3)] border border-white/20',
    hologram: 'bg-transparent border border-cyan-300/30 backdrop-blur-xl shadow-[inset_0_0_20px_rgba(0,219,222,0.1)]',
    cyber: 'bg-black border border-neon-green text-neon-green shadow-[0_0_10px_rgba(0,255,157,0.3)]',
    neural: 'bg-gradient-to-r from-purple-900 via-pink-800 to-red-900 border border-white/10'
  }

  const sizes = {
    nano: 'px-3 py-1 text-xs',
    micro: 'px-4 py-2 text-sm',
    normal: 'px-8 py-3 text-base',
    mega: 'px-12 py-5 text-xl tracking-widest'
  }

  const handleClick = async () => {
    if (disabled || loading) return
    
    setIsThinking(true)
    await new Promise(resolve => setTimeout(resolve, 300))
    if (onClick) onClick()
    
    // Explosion effect
    if (variant === 'quantum') {
      const newParticles = []
      for (let i = 0; i < 15; i++) {
         newParticles.push({ 
            x: Math.random() * 100, 
            y: Math.random() * 100, 
            id: Date.now() + i 
          })
      }
      setParticles(prev => [...prev, ...newParticles])
    }
    
    setIsThinking(false)
  }

  return (
    <motion.button
      ref={buttonRef}
      onClick={handleClick}
      disabled={disabled || loading}
      className={cn(
        "relative overflow-hidden rounded-2xl font-bold transition-all duration-300",
        "group hover:scale-[1.02] active:scale-[0.98]",
        variants[variant],
        sizes[size],
        disabled && "opacity-50 cursor-not-allowed",
        fullWidth && "w-full",
        className
      )}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Neural Follower */}
      <motion.div
        className="absolute w-24 h-24 bg-white/20 rounded-full blur-xl pointer-events-none"
        style={{ x: springX, y: springY, translateX: '-50%', translateY: '-50%' }}
      />
      
      {/* Quantum Particles */}
      <AnimatePresence>
        {particles.map(particle => (
          <motion.div
            key={particle.id}
            className="absolute w-1 h-1 bg-white rounded-full pointer-events-none"
            style={{ left: particle.x, top: particle.y }}
            initial={{ scale: 0, opacity: 1 }}
            animate={{ 
              scale: [0, 1.5, 0],
              x: Math.random() * 40 - 20,
              y: Math.random() * 40 - 20
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            onAnimationComplete={() => {
              setParticles(prev => prev.filter(p => p.id !== particle.id))
            }}
          />
        ))}
      </AnimatePresence>
      
      <div className="relative z-10 flex items-center justify-center gap-2">
        {loading || isThinking ? (
          <>
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            <span>Processing...</span>
          </>
        ) : (
          children
        )}
      </div>
      
      {/* Aura */}
      <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.button>
  )
}