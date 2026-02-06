import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { supabase } from '../../lib/supabase';
import { blogService } from '../../lib/supabase/services';
import { Input, TextArea } from '../ui/Input';
import { Button } from '../ui/Button';
import { Save, Upload, Wand2 } from 'lucide-react';

interface PostFormProps {
  post?: any;
  onSubmitSuccess: () => void;
  onCancel: () => void;
}

const PostForm: React.FC<PostFormProps> = ({ post, onSubmitSuccess, onCancel }) => {
  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm({
    defaultValues: post || {
      title: '',
      slug: '',
      excerpt: '',
      content: '', // Markdown
      tags: '', 
      cover_image: '',
      published_at: new Date().toISOString().split('T')[0],
      featured: false
    }
  });

  const [isLoading, setIsLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  // Auto-generate slug from title if slug is empty
  const title = watch('title');
  React.useEffect(() => {
    if (!post && title && !watch('slug')) {
        setValue('slug', title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
    }
  }, [title, post, setValue, watch]);

  const onSubmit = async (data: any) => {
    setIsLoading(true);
    try {
      const formattedData = {
        ...data,
        tags: Array.isArray(data.tags) 
          ? data.tags 
          : data.tags.split(',').map((t: string) => t.trim()).filter(Boolean)
      };

      if (post?.id) {
        await blogService.update(post.id, formattedData);
      } else {
        await blogService.create(formattedData);
      }
      onSubmitSuccess();
    } catch (error) {
      console.error('Error saving post:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    
    setUploading(true);
    const file = e.target.files[0];
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `blog-${Date.now()}.${fileExt}`;
      const { error: uploadError } = await supabase.storage.from('project-images').upload(fileName, file); // Reuse bucket for now
      if (uploadError) throw uploadError;
      
      const { data } = supabase.storage.from('project-images').getPublicUrl(fileName);
      setValue('cover_image', data.publicUrl);
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Title"
          {...register('title', { required: 'Title is required' })}
          error={errors.title?.message as string}
        />
        <Input
          label="Slug"
          {...register('slug', { required: 'Slug is required' })}
          error={errors.slug?.message as string}
        />
      </div>

      <div>
        <Input
        label="Cover Image URL"
        {...register('cover_image')}
        />
        <div className="mt-2 flex items-center gap-2">
            <input
            type="file"
            id="cover-upload"
            className="hidden"
            accept="image/*"
            onChange={handleImageUpload}
            />
            <label htmlFor="cover-upload">
                <Button type="button" size="sm" variant="outline" leftIcon={<Upload size={14} />} isLoading={uploading} onClick={() => document.getElementById('cover-upload')?.click()}>
                    Upload Cover
                </Button>
            </label>
        </div>
      </div>

      <TextArea
        label="Excerpt"
        {...register('excerpt')}
        placeholder="Short summary for cards..."
        rows={3}
      />

      <div className="relative">
        <TextArea
            label="Content (Markdown)"
            className="h-64 font-mono text-sm"
            {...register('content', { required: 'Content is required' })}
            error={errors.content?.message as string}
        />
        <Button 
            type="button" 
            size="sm" 
            variant="ghost" 
            className="absolute right-2 top-2 text-xs text-purple-400"
            onClick={() => setValue('content', '# New Post\n\nWrite something amazing...')}
        >
            <Wand2 size={12} className="mr-1"/> Template
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
            label="Tags (comma separated)"
            {...register('tags')}
            placeholder="React, Tutorial, AI"
        />
        <Input
            label="Publish Date"
            type="date"
            {...register('published_at')}
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="featured"
          {...register('featured')}
          className="w-4 h-4 rounded border-gray-600 text-primary focus:ring-primary bg-surface"
        />
        <label htmlFor="featured" className="text-sm text-gray-300">Feature this post</label>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="gradient" isLoading={isLoading} leftIcon={<Save size={18} />}>
          Save Article
        </Button>
      </div>
    </form>
  );
};

export default PostForm;