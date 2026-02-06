import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface ProjectCardProps {
  project: any;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <Card className="h-full flex flex-col group overflow-hidden border-white/5 bg-surface/40 hover:border-primary/30" hoverEffect="lift">
      <div className="relative aspect-video overflow-hidden">
        <img
          src={project.image_url || 'https://via.placeholder.com/800x450'}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-60" />
        
        {/* Floating Badges */}
        <div className="absolute top-3 right-3 flex gap-2">
            {project.featured && <span className="bg-yellow-500/90 text-black text-[10px] font-bold px-2 py-1 rounded shadow-lg backdrop-blur-sm">FEATURED</span>}
        </div>
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-3">
             <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{project.title}</h3>
        </div>
        
        <p className="text-gray-400 text-sm mb-4 line-clamp-3 leading-relaxed flex-1">
          {project.description}
        </p>
        
        <div className="space-y-4 mt-auto">
            <div className="flex flex-wrap gap-2">
            {project.technologies?.slice(0, 4).map((tech: string) => (
                <span
                key={tech}
                className="px-2 py-1 bg-white/5 text-gray-300 text-[10px] uppercase font-bold tracking-wider rounded border border-white/5"
                >
                {tech}
                </span>
            ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div className="flex gap-3">
                    {project.repo_url && (
                        <a href={project.repo_url} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                            <Github size={18} />
                        </a>
                    )}
                    {project.demo_url && (
                        <a href={project.demo_url} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                            <ExternalLink size={18} />
                        </a>
                    )}
                </div>
                <Button variant="ghost" size="sm" className="text-xs group/btn">
                    Details <ArrowRight size={12} className="ml-1 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
            </div>
        </div>
      </div>
    </Card>
  );
};

export default ProjectCard;
