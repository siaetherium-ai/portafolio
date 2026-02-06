import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { projectService } from '../../lib/supabase/services';
import { Input, TextArea } from '../ui/Input';
import { Button } from '../ui/Button';
import { Save, Upload, Loader2, Wand2 } from 'lucide-react';

interface ProjectFormProps {
  project?: any;
  onSubmitSuccess: () => void;
  onCancel: () => void;
}

const ProjectForm: React.FC<ProjectFormProps> = ({ project, onSubmitSuccess, onCancel }) => {
  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm({
    defaultValues: project || {
      title: '',
      description: '',
      technologies: '', // Will be comma separated string in UI
      repo_url: '',
      demo_url: '',
      image_url: '',
      featured: false,
      role: '',
      challenges: ''
    }
  });

  const [isLoading, setIsLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const onSubmit = async (data: any) => {
    setIsLoading(true);
    try {
      // Format technologies from string to array
      const formattedData = {
        ...data,
        technologies: Array.isArray(data.technologies) 
          ? data.technologies 
          : data.technologies.split(',').map((t: string) => t.trim()).filter(Boolean)
      };

      if (project?.id) {
        await projectService.update(project.id, formattedData);
      } else {
        await projectService.create(formattedData);
      }
      onSubmitSuccess();
    } catch (error) {
      console.error('Error saving project:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    
    setUploading(true);
    const file = e.target.files[0];
    try {
      const publicUrl = await projectService.uploadImage(file);
      if (publicUrl) {
        setValue('image_url', publicUrl);
      }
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
        
        <div>
           <Input
            label="Image URL"
            {...register('image_url')}
            placeholder="https://..."
          />
          <div className="mt-2 flex items-center gap-2">
             <input
                type="file"
                id="image-upload"
                className="hidden"
                accept="image/*"
                onChange={handleImageUpload}
             />
             <label htmlFor="image-upload">
                 <Button type="button" size="sm" variant="outline" leftIcon={<Upload size={14} />} isLoading={uploading} onClick={() => document.getElementById('image-upload')?.click()}>
                     Upload Image
                 </Button>
             </label>
             <span className="text-xs text-gray-500">or paste URL above</span>
          </div>
        </div>
      </div>

      <div className="relative">
        <TextArea
            label="Description"
            className="h-32"
            {...register('description', { required: 'Description is required' })}
            error={errors.description?.message as string}
        />
        <Button 
            type="button" 
            size="sm" 
            variant="ghost" 
            className="absolute right-2 top-2 text-xs text-purple-400"
            onClick={() => setValue('description', 'AI Generated: A cutting-edge web application built to solve complex problems with elegant code.')}
        >
            <Wand2 size={12} className="mr-1"/> AI Enhance
        </Button>
      </div>

      <Input
        label="Technologies (comma separated)"
        {...register('technologies')}
        placeholder="React, TypeScript, Supabase, Tailwind"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input label="Demo URL" {...register('demo_url')} />
        <Input label="Repo URL" {...register('repo_url')} />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input label="My Role" {...register('role')} placeholder="Lead Developer" />
        <Input label="Challenges" {...register('challenges')} placeholder="Key technical challenges solved..." />
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="featured"
          {...register('featured')}
          className="w-4 h-4 rounded border-gray-600 text-primary focus:ring-primary bg-surface"
        />
        <label htmlFor="featured" className="text-sm text-gray-300">Feature this project on homepage</label>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="gradient" isLoading={isLoading} leftIcon={<Save size={18} />}>
          Save Project
        </Button>
      </div>
    </form>
  );
};

export default ProjectForm;
