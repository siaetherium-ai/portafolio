import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Project } from '../types';
import { Github, ExternalLink, X, Filter, LayoutGrid } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { fadeInUp } from '../lib/animations';

export const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      const { data } = await (supabase
        .from('projects') as any)
        .select('*')
        .order('created_at', { ascending: false });
      if (data) {
        setProjects(data);
        setFilteredProjects(data);
      }
      setLoading(false);
    };
    fetch();
  }, []);

  useEffect(() => {
    if (selectedTech) {
      setFilteredProjects(projects.filter(p => p.technologies?.includes(selectedTech)));
    } else {
      setFilteredProjects(projects);
    }
  }, [selectedTech, projects]);

  const allTechnologies = Array.from(new Set(projects.flatMap(p => p.technologies || [])));

  return (
    <div className="min-h-screen bg-background pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">Built with <span className="text-gradient-premium">Passion</span></h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">Explore my portfolio of applications, experiments, and open-source contributions.</p>
        </motion.div>
        
        {/* Modern Filter Bar */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 sticky top-24 z-30 p-4 glass-panel rounded-2xl backdrop-blur-xl"
        >
          <div className="flex items-center gap-2 text-gray-400">
             <Filter size={20} />
             <span className="font-medium text-sm">Filter by:</span>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <Button 
                variant={selectedTech === null ? 'primary' : 'ghost'} 
                size="sm"
                onClick={() => setSelectedTech(null)}
                className="rounded-full"
            >
                All Works
            </Button>
            {allTechnologies.map(tech => (
                <Button
                key={tech}
                variant={selectedTech === tech ? 'primary' : 'ghost'}
                size="sm"
                onClick={() => setSelectedTech(tech)}
                className="rounded-full"
                >
                {tech}
                </Button>
            ))}
          </div>
        </motion.div>

        {/* Premium Grid - Masonry style simulation using Columns */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          <AnimatePresence>
            {filteredProjects.map((project, i) => (
              <motion.div 
                key={project.id} 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedProject(project)}
                className="break-inside-avoid mb-8"
              >
                <Card className="cursor-pointer group border-white/5 hover:border-primary/50 transition-colors">
                  <div className="relative overflow-hidden aspect-video">
                    <img
                      src={project.image_url}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4">
                        <span className="text-white font-medium mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">View Details</span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{project.title}</h3>
                        <div className="flex gap-2">
                             {project.repo_url && <a href={project.repo_url} target="_blank" onClick={e => e.stopPropagation()} className="text-gray-400 hover:text-white"><Github size={18}/></a>}
                             {project.demo_url && <a href={project.demo_url} target="_blank" onClick={e => e.stopPropagation()} className="text-gray-400 hover:text-white"><ExternalLink size={18}/></a>}
                        </div>
                    </div>
                    <p className="text-gray-400 text-sm line-clamp-2 mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies?.slice(0, 3).map(tech => (
                        <span key={tech} className="text-[10px] uppercase tracking-wider font-bold text-gray-400 bg-white/5 px-2 py-1 rounded">{tech}</span>
                      ))}
                      {project.technologies.length > 3 && <span className="text-[10px] text-gray-500 px-2 py-1">+{project.technologies.length - 3}</span>}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Cinematic Detail Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div 
                initial={{ opacity: 0, y: 100, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 100, scale: 0.95 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="bg-surface border border-white/10 w-full max-w-6xl max-h-[90vh] overflow-hidden rounded-3xl shadow-2xl relative flex flex-col md:flex-row"
                onClick={e => e.stopPropagation()}
              >
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full hover:bg-primary transition-colors z-20 border border-white/10"
                >
                  <X size={20} />
                </button>

                <div className="md:w-3/5 bg-black h-[300px] md:h-auto relative">
                     <img 
                        src={selectedProject.image_url} 
                        alt={selectedProject.title} 
                        className="w-full h-full object-cover"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-50 md:hidden" />
                </div>

                <div className="md:w-2/5 p-8 md:p-10 overflow-y-auto bg-surface relative">
                    <div className="space-y-6">
                        <div>
                            <h2 className="text-4xl font-display font-bold text-white mb-4">{selectedProject.title}</h2>
                            <div className="flex flex-wrap gap-2">
                                {selectedProject.technologies?.map(tech => (
                                    <span key={tech} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20 uppercase tracking-wide">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="prose prose-invert prose-sm">
                            <p className="text-gray-300 leading-relaxed text-base">{selectedProject.description}</p>
                        </div>

                        <div className="grid grid-cols-1 gap-4 py-4 border-y border-white/5">
                            {selectedProject.role && (
                                <div>
                                    <h4 className="text-xs uppercase text-gray-500 font-bold mb-1">My Role</h4>
                                    <p className="text-white font-medium">{selectedProject.role}</p>
                                </div>
                            )}
                            {selectedProject.challenges && (
                                <div>
                                    <h4 className="text-xs uppercase text-gray-500 font-bold mb-1">Key Challenges</h4>
                                    <p className="text-gray-300 text-sm">{selectedProject.challenges}</p>
                                </div>
                            )}
                        </div>

                        <div className="flex gap-4 pt-2">
                            {selectedProject.demo_url && (
                                <a href={selectedProject.demo_url} target="_blank" rel="noopener noreferrer" className="flex-1">
                                    <Button variant="gradient" className="w-full h-12" rightIcon={<ExternalLink size={18} />}>Live Demo</Button>
                                </a>
                            )}
                            {selectedProject.repo_url && (
                                <a href={selectedProject.repo_url} target="_blank" rel="noopener noreferrer" className="flex-1">
                                    <Button variant="outline" className="w-full h-12" leftIcon={<Github size={18} />}>Source Code</Button>
                                </a>
                            )}
                        </div>
                    </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};