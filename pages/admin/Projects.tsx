import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Plus, Search, Filter, Edit, Trash2, Eye, ChevronLeft, ChevronRight 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { projectService } from '../../lib/supabase/services';
import AdminLayout from '../../components/layout/AdminLayout';
import { Button } from '../../components/ui/Button';
import { Card, CardContent } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';
import ProjectForm from '../../components/admin/ProjectForm';

export const AdminProjects = () => {
  const [searchParams] = useSearchParams();
  const [projects, setProjects] = useState<any[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    loadProjects();
    if (searchParams.get('create') === 'true') {
        setShowCreateModal(true);
    }
  }, [searchParams]);

  useEffect(() => {
    filterProjects();
  }, [projects, searchTerm]);

  const loadProjects = async () => {
    try {
      setIsLoading(true);
      const data = await projectService.getAll();
      setProjects(data || []);
    } catch (error) {
      console.error('Error loading projects:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterProjects = () => {
    if (!searchTerm.trim()) {
      setFilteredProjects(projects);
      return;
    }
    const filtered = projects.filter(project =>
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.technologies?.some((tech: string) =>
        tech.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
    setFilteredProjects(filtered);
    setCurrentPage(1);
  };

  const handleDelete = async () => {
    if (!selectedProject) return;
    try {
      await projectService.delete(selectedProject.id);
      await loadProjects();
      setShowDeleteModal(false);
      setSelectedProject(null);
    } catch (error) {
      console.error('Error deleting project:', error);
    }
  };

  const handleCreateSuccess = () => {
    setShowCreateModal(false);
    loadProjects();
  };

  const handleUpdateSuccess = () => {
    setSelectedProject(null);
    loadProjects();
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProjects.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white">Project Manager</h1>
            <p className="text-gray-400 mt-2">Manage your portfolio ({projects.length} total)</p>
          </div>
          <Button onClick={() => setShowCreateModal(true)} leftIcon={<Plus className="h-4 w-4" />} variant="gradient">
            New Project
          </Button>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-4 flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 h-4 w-4" />
                <input 
                    type="text" 
                    placeholder="Search projects..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-white focus:outline-none focus:border-primary transition-colors"
                />
            </div>
            <Button variant="outline" size="sm" leftIcon={<Filter className="h-4 w-4" />}>Filter</Button>
          </CardContent>
        </Card>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {currentItems.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Card className="h-full flex flex-col group overflow-hidden" hoverEffect="lift">
                    <div className="relative h-48 overflow-hidden">
                        <img 
                            src={project.image_url || 'https://via.placeholder.com/800x400'} 
                            alt={project.title} 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                            <Button size="sm" variant="glass" onClick={() => setSelectedProject(project)}>
                                <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="glass" className="hover:bg-red-500/80" onClick={() => { setSelectedProject(project); setShowDeleteModal(true); }}>
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                        {project.featured && (
                            <span className="absolute top-2 right-2 px-2 py-1 bg-yellow-500 text-black text-[10px] font-bold uppercase rounded">Featured</span>
                        )}
                    </div>
                    <CardContent className="p-5 flex-1 flex flex-col">
                        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                        <p className="text-gray-400 text-sm line-clamp-2 mb-4 flex-1">{project.description}</p>
                        <div className="flex flex-wrap gap-2">
                             {project.technologies?.slice(0, 3).map((tech: string) => (
                                <span key={tech} className="px-2 py-1 bg-white/5 rounded text-[10px] text-gray-400 border border-white/5">{tech}</span>
                             ))}
                        </div>
                    </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-white/10 pt-4">
             <p className="text-sm text-gray-500">Showing {currentItems.length} of {filteredProjects.length} results</p>
             <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))} disabled={currentPage === 1}>
                    <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))} disabled={currentPage === totalPages}>
                    <ChevronRight className="h-4 w-4" />
                </Button>
             </div>
        </div>
      </div>

      {/* Modals */}
      <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} title="Create New Project" size="lg">
        <ProjectForm onSubmitSuccess={handleCreateSuccess} onCancel={() => setShowCreateModal(false)} />
      </Modal>

      <Modal isOpen={!!selectedProject && !showDeleteModal} onClose={() => setSelectedProject(null)} title="Edit Project" size="lg">
        <ProjectForm project={selectedProject} onSubmitSuccess={handleUpdateSuccess} onCancel={() => setSelectedProject(null)} />
      </Modal>

      <Modal isOpen={showDeleteModal} onClose={() => { setShowDeleteModal(false); setSelectedProject(null); }} title="Confirm Deletion" size="sm">
        <div className="space-y-4">
          <p className="text-gray-300">Are you sure you want to delete <strong>{selectedProject?.title}</strong>? This cannot be undone.</p>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={() => { setShowDeleteModal(false); setSelectedProject(null); }}>Cancel</Button>
            <Button variant="primary" className="bg-red-600 hover:bg-red-700 border-none" onClick={handleDelete}>Delete Project</Button>
          </div>
        </div>
      </Modal>
    </AdminLayout>
  );
};

export default AdminProjects;