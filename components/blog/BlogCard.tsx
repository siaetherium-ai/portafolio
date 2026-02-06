import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ChevronRight } from 'lucide-react';
import { Card } from '../ui/Card';

interface BlogCardProps {
  post: any;
}

const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
  return (
    <Card className="h-full flex flex-col group bg-surface/40 hover:bg-surface/60" hoverEffect="scale">
      {post.cover_image && (
        <div className="relative aspect-[2/1] overflow-hidden">
          <img
            src={post.cover_image}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-60" />
        </div>
      )}
      
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
          <div className="flex items-center gap-1">
            <Calendar size={12} />
            {new Date(post.published_at || post.created_at).toLocaleDateString()}
          </div>
          <div className="flex items-center gap-1">
            <User size={12} />
            Héctor
          </div>
        </div>

        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors leading-tight">
          {post.title}
        </h3>
        
        <p className="text-gray-400 text-sm mb-6 line-clamp-3 leading-relaxed flex-1">
          {post.excerpt}
        </p>
        
        <div className="flex items-center text-primary text-sm font-medium group-hover:translate-x-2 transition-transform mt-auto">
          Read Article <ChevronRight size={16} />
        </div>
      </div>
    </Card>
  );
};

export default BlogCard;
