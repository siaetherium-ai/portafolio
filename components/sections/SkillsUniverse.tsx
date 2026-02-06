import React, { useRef, useState, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text, Float, OrbitControls } from '@react-three/drei'
import { motion } from 'framer-motion'
import * as THREE from 'three'
import { PERSONAL_PROFILE } from '../../lib/constants'

const Word = ({ children, ...props }: any) => {
  const color = new THREE.Color()
  const fontProps = { fontSize: 2.5, letterSpacing: -0.05, lineHeight: 1, 'material-toneMapped': false }
  const ref = useRef<any>(null)
  const [hovered, setHovered] = useState(false)
  const over = (e: any) => (e.stopPropagation(), setHovered(true))
  const out = () => setHovered(false)

  useFrame(({ camera }) => {
    // Make text face camera
    ref.current.quaternion.copy(camera.quaternion)
    // Animate color on hover
    ref.current.material.color.lerp(color.set(hovered ? '#00DBDE' : '#ffffff'), 0.1)
  })

  return (
    <Float floatIntensity={5} rotationIntensity={2}>
      <Text ref={ref} onPointerOver={over} onPointerOut={out} {...props} {...fontProps} children={children} />
    </Float>
  )
}

const Cloud = ({ radius = 20 }) => {
  // Combine all skills
  const words = useMemo(() => {
    const allSkills = [
      ...PERSONAL_PROFILE.skills.expert, 
      ...PERSONAL_PROFILE.skills.advanced,
      ...PERSONAL_PROFILE.skills.intermediate,
      ...PERSONAL_PROFILE.skills.learning
    ]
    // Spherical distribution
    return allSkills.map((skill, i) => {
      const phi = Math.acos(-1 + (2 * i) / allSkills.length)
      const theta = Math.sqrt(allSkills.length * Math.PI) * phi
      return [
        new THREE.Vector3(radius * Math.cos(theta) * Math.sin(phi), radius * Math.sin(theta) * Math.sin(phi), radius * Math.cos(phi)),
        skill
      ]
    })
  }, [radius])

  return (
    <>
      {words.map(([pos, word], index) => (
        // @ts-ignore
        <Word key={index} position={pos} children={word} />
      ))}
    </>
  )
}

export const SkillsUniverse = () => {
  return (
    <section className="py-24 bg-[#050508] relative overflow-hidden">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
            TECHNICAL ARSENAL
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Mastering the <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Digital Realm</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            My expertise spans across the entire stack, from crafting pixel-perfect interfaces to architecting robust backend systems. I'm constantly expanding my universe of knowledge.
          </p>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                <div className="w-8 h-1 bg-cyan-500 rounded-full" /> Expert
              </h3>
              <div className="flex flex-wrap gap-2">
                {PERSONAL_PROFILE.skills.expert.map(s => (
                  <span key={s} className="px-3 py-1 bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 rounded text-sm">{s}</span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                <div className="w-8 h-1 bg-purple-500 rounded-full" /> Advanced
              </h3>
              <div className="flex flex-wrap gap-2">
                {PERSONAL_PROFILE.skills.advanced.map(s => (
                  <span key={s} className="px-3 py-1 bg-purple-500/10 text-purple-300 border border-purple-500/20 rounded text-sm">{s}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* 3D Cloud */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="h-[500px] w-full relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-cyan-500/5 rounded-full blur-3xl" />
          <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 35], fov: 90 }}>
            {/* @ts-ignore */}
            <fog attach="fog" args={['#202025', 0, 80]} />
            <Cloud radius={25} />
            <OrbitControls autoRotate enableZoom={false} enablePan={false} />
          </Canvas>
        </motion.div>

      </div>
    </section>
  )
}