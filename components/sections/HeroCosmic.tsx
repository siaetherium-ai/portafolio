import React, { useRef, useState, useEffect, Suspense } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Points, PointMaterial, Sphere, Float } from '@react-three/drei'
import * as random from 'maath/random'
import { NeuroButton } from '../neuro/NeuroButton'
import { HoloCard } from '../neuro/HoloCard'
import { supabase } from '../../lib/supabase'

const StarField = (props: any) => {
  const ref = useRef<any>(null)
  const [sphere] = useState(() => 
    random.inSphere(new Float32Array(3000), { radius: 1.5 }) as Float32Array
  )
  
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 15
      ref.current.rotation.y -= delta / 20
    }
  })

  return (
    // @ts-ignore
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#00DBDE"
          size={0.003}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.8}
        />
      </Points>
    {/* @ts-ignore */}
    </group>
  )
}

const Nebula = () => {
  const meshRef = useRef<any>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.05
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.02
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <Sphere ref={meshRef} args={[1, 32, 32]} scale={2}>
        {/* @ts-ignore */}
        <meshBasicMaterial
          color="#8B5CF6"
          transparent
          opacity={0.03}
          wireframe
        />
      </Sphere>
    </Float>
  )
}

export const HeroCosmic = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [typedText, setTypedText] = useState('')
  const [cursorVisible, setCursorVisible] = useState(true)
  const [stats, setStats] = useState({ projects: 0, blogs: 0 })
  const fullText = "HÉCTOR MÉNDEZ"
  
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 150])

  useEffect(() => {
    let currentIndex = 0
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setTypedText(fullText.slice(0, currentIndex))
        currentIndex++
      } else {
        clearInterval(interval)
        setInterval(() => setCursorVisible(p => !p), 500)
      }
    }, 100)

    // Fetch dynamic stats from Supabase
    const fetchStats = async () => {
        try {
            const [projRes, blogRes] = await Promise.all([
                supabase.from('projects').select('*', { count: 'exact', head: true }),
                supabase.from('posts').select('*', { count: 'exact', head: true }) // Fixed: changed 'blog_posts' to 'posts'
            ]);
            
            setStats({
                projects: projRes.count || 0,
                blogs: blogRes.count || 0
            })
        } catch (e) {
            console.error("Error fetching portfolio stats", e)
        }
    }
    
    // Initial fetch
    fetchStats()

    // Realtime Subscription for Live Updates
    const subscription = supabase
      .channel('public:stats')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'posts' }, () => {
         fetchStats()
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'projects' }, () => {
         fetchStats()
      })
      .subscribe()

    return () => {
        clearInterval(interval)
        supabase.removeChannel(subscription)
    }
  }, [])

  return (
    <div ref={containerRef} className="relative h-screen w-full bg-darkMatter overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 1] }}>
            <Suspense fallback={null}>
                <StarField />
                <Nebula />
            </Suspense>
        </Canvas>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center">
        <motion.div style={{ y }} className="max-w-5xl mx-auto text-center md:text-left">
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="inline-block mb-4 px-4 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 font-mono text-sm"
            >
                SYSTEM ONLINE • QUANTUM CORE ACTIVE
            </motion.div>

            <h1 className="text-6xl md:text-9xl font-black mb-8 tracking-tighter">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 animate-gradient-x">
                {typedText}
              </span>
              <span className={`ml-2 text-cyan-500 ${cursorVisible ? 'opacity-100' : 'opacity-0'}`}>_</span>
            </h1>

            <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl font-light leading-relaxed"
            >
                Architecting <span className="text-white font-medium">multi-dimensional</span> digital experiences with 
                advanced intelligence and <span className="text-white font-medium">quantum precision</span>.
            </motion.p>

            <div className="flex flex-wrap gap-6 justify-center md:justify-start">
                <NeuroButton variant="quantum" size="mega" intelligence="predictive" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth'})}>
                    INITIALIZE PROJECTS
                </NeuroButton>
                <NeuroButton variant="hologram" size="mega" onClick={() => window.open('/cv-download', '_blank')}>
                    DOWNLOAD DATA
                </NeuroButton>
            </div>
        </motion.div>
      </div>

      {/* Floating Stats */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-0 right-0 z-20 container mx-auto px-6 hidden md:block"
      >
        <div className="grid grid-cols-4 gap-6">
            {[
                { label: 'PROJECTS', val: `${stats.projects}+` },
                { label: 'STACK', val: 'FULL' },
                { label: 'UPTIME', val: '99.9%' },
                { label: 'BLOG', val: `${stats.blogs} Posts` }
            ].map((stat, i) => (
                <HoloCard key={i} intensity={5} className="bg-black/40 border-white/5">
                    <div className="p-4 text-center">
                        <div className="text-3xl font-bold text-white">{stat.val}</div>
                        <div className="text-xs text-cyan-500 font-mono mt-1 tracking-widest">{stat.label}</div>
                    </div>
                </HoloCard>
            ))}
        </div>
      </motion.div>
    </div>
  )
}