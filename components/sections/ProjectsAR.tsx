import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { NeuroButton } from '../neuro/NeuroButton'
import { HoloCard } from '../neuro/HoloCard'
import { enhancedSupabase } from '../../lib/supabase/supabase-ai'
import { Github, ExternalLink, X, Cpu } from 'lucide-react'

export const ProjectsAR = () => {
  const [projects, setProjects] = useState<any[]>([])
  const [selectedProject, setSelectedProject] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      setIsLoading(true)
      const { data } = await enhancedSupabase.smartQuery('projects', { limit: 6, order: { column: 'created_at', ascending: false } })
      if (data) setProjects(data)
      setIsLoading(false)
    }
    fetch()
  }, [])

  return (
    <div id="projects" className="relative min-h-screen py-32 bg-darkMatter">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-black mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              PROJECT MATRIX
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A collection of quantum-ready applications and digital constructs.
          </p>
        </motion.div>

        {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1,2,3].map(i => <div key={i} className="h-96 rounded-3xl bg-white/5 animate-pulse" />)}
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
                {projects.map((project, i) => (
                <motion.div
                    key={project.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                >
                    <HoloCard 
                        intensity={20} 
                        className="h-full group cursor-pointer"
                        onClick={() => setSelectedProject(project)}
                    >
                        <div className="relative aspect-video overflow-hidden rounded-t-3xl">
                            <img src={project.image_url} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                            <div className="absolute bottom-4 left-4">
                                <h3 className="text-2xl font-bold text-white mb-1">{project.title}</h3>
                            </div>
                        </div>
                        <div className="p-6">
                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.technologies?.slice(0, 3).map((t: string) => (
                                    <span key={t} className="px-3 py-1 bg-white/5 rounded-full text-xs text-cyan-400 font-mono border border-cyan-900/50">{t}</span>
                                ))}
                            </div>
                            <p className="text-gray-400 text-sm line-clamp-3 mb-6">{project.description}</p>
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-gray-500 font-mono">ID: {project.id.slice(0,8)}</span>
                                <Cpu className="text-purple-500 w-5 h-5 animate-pulse" />
                            </div>
                        </div>
                    </HoloCard>
                </motion.div>
                ))}
            </AnimatePresence>
            </div>
        )}

        {/* Cinematic Modal */}
        <AnimatePresence>
            {selectedProject && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
                    onClick={() => setSelectedProject(null)}
                >
                    <motion.div 
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="relative w-full max-w-5xl"
                        onClick={e => e.stopPropagation()}
                    >
                        <HoloCard intensity={30} className="border border-cyan-500/30 overflow-hidden bg-[#050508]">
                            <div className="grid md:grid-cols-2">
                                <div className="h-[300px] md:h-auto relative bg-black">
                                    <img src={selectedProject.image_url} className="w-full h-full object-cover opacity-80" />
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#050508]" />
                                </div>
                                <div className="p-8 md:p-12 relative">
                                    <button onClick={() => setSelectedProject(null)} className="absolute top-6 right-6 text-gray-400 hover:text-white"><X /></button>
                                    
                                    <h2 className="text-4xl md:text-5xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">{selectedProject.title}</h2>
                                    
                                    <div className="space-y-6">
                                        <p className="text-lg text-gray-300 leading-relaxed font-light">{selectedProject.description}</p>
                                        
                                        <div>
                                            <h4 className="text-cyan-400 font-mono text-sm mb-3 tracking-widest">TECH STACK</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {selectedProject.technologies?.map((t: string) => (
                                                    <span key={t} className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-gray-300">
                                                        {t}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="flex gap-4 pt-4">
                                            {selectedProject.demo_url && (
                                                <a href={selectedProject.demo_url} target="_blank" className="flex-1">
                                                    <NeuroButton variant="quantum" className="w-full" size="micro">
                                                        <ExternalLink className="mr-2 w-4 h-4"/> LIVE DEMO
                                                    </NeuroButton>
                                                </a>
                                            )}
                                            {selectedProject.repo_url && (
                                                <a href={selectedProject.repo_url} target="_blank" className="flex-1">
                                                    <NeuroButton variant="hologram" className="w-full" size="micro">
                                                        <Github className="mr-2 w-4 h-4"/> CODE
                                                    </NeuroButton>
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </HoloCard>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
      </div>
    </div>
  )
}
