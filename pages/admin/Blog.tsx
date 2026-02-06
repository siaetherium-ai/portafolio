import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { blogService } from '../../lib/supabase/services';
import AdminLayout from '../../components/layout/AdminLayout';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import Modal from '../../components/ui/Modal';
import PostForm from '../../components/admin/PostForm';

export const AdminBlog = () => {
  const [posts, setPosts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedPost, setSelectedPost] = useState<any>(null);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    setIsLoading(true);
    try {
      const data = await blogService.getAll();
      setPosts(data || []);
    } catch (error) {
      console.error("Failed to load posts", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedPost) return;
    try {
      await blogService.delete(selectedPost.id);
      await loadPosts();
      setShowDeleteModal(false);
      setSelectedPost(null);
    } catch (error) {
      console.error("Failed to delete post", error);
    }
  };

  const filteredPosts = posts.filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white">Blog Content</h1>
            <p className="text-gray-400 mt-2">Manage your thoughts and tutorials</p>
          </div>
          <Button onClick={() => setShowCreateModal(true)} leftIcon={<Plus className="h-4 w-4" />} variant="gradient">
            Write Article
          </Button>
        </div>

        <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 h-4 w-4" />
            <input 
                type="text" 
                placeholder="Search posts..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
            />
        </div>

        <div className="grid grid-cols-1 gap-4">
            <AnimatePresence>
                {filteredPosts.map((post, i) => (
                    <motion.div key={post.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                        <Card className="flex flex-col md:flex-row gap-4 p-4 items-center bg-white/5 border-white/5 hover:border-white/20 transition-all">
                            {post.cover_image && (
                                <img src={post.cover_image} className="w-20 h-20 object-cover rounded-lg bg-black/50" alt="" />
                            )}
                            <div className="flex-1">
                                <h3 className="text-lg font-bold text-white">{post.title}</h3>
                                <p className="text-sm text-gray-400 line-clamp-1">{post.excerpt || 'No excerpt'}</p>
                                <div className="flex gap-2 mt-2">
                                    {post.tags?.map((t: string) => <span key={t} className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-gray-300">{t}</span>)}
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Button size="sm" variant="ghost" onClick={() => { setSelectedPost(post); setShowCreateModal(true); }}>
                                    <Edit size={16} />
                                </Button>
                                <Button size="sm" variant="ghost" className="text-red-400 hover:bg-red-500/10" onClick={() => { setSelectedPost(post); setShowDeleteModal(true); }}>
                                    <Trash2 size={16} />
                                </Button>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
      </div>

      <Modal isOpen={showCreateModal} onClose={() => { setShowCreateModal(false); setSelectedPost(null); }} title={selectedPost ? "Edit Article" : "New Article"} size="lg">
        <PostForm post={selectedPost} onSubmitSuccess={() => { setShowCreateModal(false); setSelectedPost(null); loadPosts(); }} onCancel={() => { setShowCreateModal(false); setSelectedPost(null); }} />
      </Modal>

      <Modal isOpen={showDeleteModal} onClose={() => setShowDeleteModal(false)} title="Delete Article" size="sm">
        <div className="space-y-4">
            <p>Are you sure you want to delete this post?</p>
            <div className="flex justify-end gap-2">
                <Button variant="ghost" onClick={() => setShowDeleteModal(false)}>Cancel</Button>
                <Button variant="primary" className="bg-red-500 hover:bg-red-600" onClick={handleDelete}>Delete</Button>
            </div>
        </div>
      </Modal>
    </AdminLayout>
  );
};