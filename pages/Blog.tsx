import React, { useEffect, useState } from 'react';
import { BlogPost } from '../types';
import { blogService } from '../lib/supabase/services';
import { Search, Calendar, User, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { SharedCard, CardContent, CardFooter } from '../components/ui/SharedCard';
import { Button } from '../components/ui/Button';

// A simple Markdown component placeholder. 
const MarkdownViewer: React.FC<{ content: string }> = ({ content }) => {
  return (
    <div className="prose prose-invert max-w-none prose-lg prose-headings:font-display prose-a:text-primary">
      {content}
    </div>
  );
};

export const Blog: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const data = await blogService.getAll();
        if (data) setPosts(data as unknown as BlogPost[]);
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(search.toLowerCase()) || 
    post.tags?.some(tag => tag.toLowerCase().includes(search.toLowerCase()))
  );

  if (activePost) {
    return (
      <div className="min-h-screen bg-background py-32 px-4">
        <article className="max-w-3xl mx-auto">
            <Button 
                variant="ghost"
                onClick={() => setActivePost(null)}
                className="mb-8 pl-0 hover:pl-2 transition-all"
                leftIcon={<ChevronRight className="rotate-180" size={18} />}
            >
                Back to Articles
            </Button>
            
            <div className="mb-12">
                <div className="flex gap-2 mb-6">
                     {activePost.tags?.map(tag => (
                        <span key={tag} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">{tag}</span>
                     ))}
                </div>
                <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">{activePost.title}</h1>
                
                <div className="flex items-center gap-6 text-gray-400 text-sm border-b border-white/10 pb-8">
                    <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        {new Date(activePost.published_at || activePost.created_at).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-2">
                        <User size={16} />
                        Héctor Méndez
                    </div>
                </div>
            </div>

            {activePost.cover_image && (
                 <img 
                    src={activePost.cover_image} 
                    alt={activePost.title} 
                    className="w-full h-auto rounded-2xl mb-12 border border-white/10 shadow-2xl" 
                 />
            )}
            
            <div className="glass-panel p-8 md:p-12 rounded-2xl">
                 <MarkdownViewer content={activePost.content} />
            </div>
        </article>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Insights & Thoughts</h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">Exploring technology, architecture, and the journey of learning.</p>
            </div>

            <div className="max-w-2xl mx-auto mb-16 relative">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                    <Search className="text-gray-500" size={20} />
                </div>
                <input
                    type="text"
                    placeholder="Search articles..."
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {loading ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1,2,3].map(i => <div key={i} className="h-96 bg-white/5 animate-pulse rounded-2xl" />)}
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredPosts.map((post, i) => (
                        <motion.div
                            key={post.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <SharedCard 
                                variant="interactive" 
                                className="h-full flex flex-col"
                                onClick={() => setActivePost(post)}
                            >
                                {post.cover_image && (
                                    <div className="h-48 overflow-hidden relative">
                                        <img src={post.cover_image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt={post.title} />
                                        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-60" />
                                    </div>
                                )}
                                <CardContent className="flex-1 p-8">
                                    <div className="flex gap-2 mb-4">
                                         {post.tags?.slice(0, 2).map(tag => (
                                             <span key={tag} className="text-[10px] uppercase font-bold tracking-wider text-gray-400 bg-white/5 px-2 py-1 rounded border border-white/5">{tag}</span>
                                         ))}
                                    </div>
                                    <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors leading-tight">
                                        {post.title}
                                    </h2>
                                    <p className="text-gray-400 text-sm line-clamp-3 mb-6 leading-relaxed">
                                        {post.excerpt}
                                    </p>
                                    <div className="flex items-center gap-2 text-sm text-primary font-medium mt-auto group-hover:translate-x-2 transition-transform">
                                        Read Article <ChevronRight size={16} />
                                    </div>
                                </CardContent>
                                <CardFooter className="px-8 py-4 border-t border-white/5 text-xs text-gray-500 flex justify-between">
                                    <span>{new Date(post.published_at || post.created_at).toLocaleDateString()}</span>
                                    <span>5 min read</span>
                                </CardFooter>
                            </SharedCard>
                        </motion.div>
                    ))}
                    {filteredPosts.length === 0 && (
                        <div className="col-span-full text-center py-20 text-gray-500">
                            No articles found matching your search.
                        </div>
                    )}
                </div>
            )}
        </div>
    </div>
  );
};