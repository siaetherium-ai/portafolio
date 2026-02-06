import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { supabase } from '../../lib/supabase';
import AdminLayout from '../../components/layout/AdminLayout';
import { Input, TextArea } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Save, Upload, User, FileText } from 'lucide-react';

export const AdminProfile = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { register, handleSubmit, setValue, watch } = useForm();
  const [avatarPreview, setAvatarPreview] = useState<string>('');

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const { data } = await (supabase
        .from('profile') as any)
        .select('*')
        .limit(1)
        .single();
    if (data) {
        setValue('name', data.name);
        setValue('title', data.title);
        setValue('bio', data.bio);
        setValue('skills', data.skills?.join(', '));
        setValue('cv_url', data.cv_url);
        setValue('avatar_url', data.avatar_url);
        if (data.avatar_url) setAvatarPreview(data.avatar_url);
    }
    setLoading(false);
  };

  const onSubmit = async (data: any) => {
    setSaving(true);
    try {
        const updates = {
            ...data,
            skills: data.skills.split(',').map((s: string) => s.trim()).filter(Boolean),
            updated_at: new Date()
        };

        // Upsert logic (assuming single profile row usually, or handle ID if stored)
        const { data: existing } = await (supabase
            .from('profile') as any)
            .select('id')
            .limit(1)
            .single();
        
        if (existing) {
            await (supabase
                .from('profile') as any)
                .update(updates)
                .eq('id', existing.id);
        } else {
            await (supabase
                .from('profile') as any)
                .insert([updates]);
        }
        alert('Profile updated successfully');
    } catch (e) {
        console.error(e);
        alert('Error saving profile');
    } finally {
        setSaving(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'avatar' | 'cv') => {
    if (!e.target.files?.length) return;
    const file = e.target.files[0];
    const bucket = type === 'avatar' ? 'avatars' : 'cvs';
    const ext = file.name.split('.').pop();
    const fileName = `${type}-${Date.now()}.${ext}`;

    try {
        const { error } = await supabase.storage.from(bucket).upload(fileName, file);
        if (error) throw error;
        
        const { data } = supabase.storage.from(bucket).getPublicUrl(fileName);
        setValue(type === 'avatar' ? 'avatar_url' : 'cv_url', data.publicUrl);
        if (type === 'avatar') setAvatarPreview(data.publicUrl);
    } catch (e) {
        alert('Upload failed');
    }
  };

  if (loading) return <AdminLayout>Loading matrix data...</AdminLayout>;

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
            <h1 className="text-3xl font-bold text-white">Profile Identity</h1>
            <p className="text-gray-400 mt-2">Update your public persona and credentials</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
                {/* Avatar Section */}
                <div className="md:col-span-1">
                    <Card className="p-6 text-center h-full flex flex-col items-center justify-center gap-4 border-dashed border-white/20 bg-transparent">
                        <div className="w-32 h-32 rounded-full overflow-hidden bg-white/5 border-2 border-cyan-500/50 relative">
                            {avatarPreview ? (
                                <img src={avatarPreview} className="w-full h-full object-cover" />
                            ) : (
                                <User className="w-12 h-12 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gray-500" />
                            )}
                        </div>
                        <input type="file" id="avatar-upload" hidden accept="image/*" onChange={(e) => handleFileUpload(e, 'avatar')} />
                        <Button type="button" size="sm" variant="outline" onClick={() => document.getElementById('avatar-upload')?.click()}>
                            Change Avatar
                        </Button>
                        <input type="hidden" {...register('avatar_url')} />
                    </Card>
                </div>

                {/* Info Section */}
                <div className="md:col-span-2 space-y-6">
                    <Card className="p-6">
                        <div className="grid gap-6">
                            <Input label="Full Name" {...register('name')} />
                            <Input label="Professional Title" {...register('title')} />
                            <TextArea label="Bio" {...register('bio')} rows={4} />
                            <Input label="Skills (comma separated)" {...register('skills')} placeholder="React, Node.js, AI..." />
                        </div>
                    </Card>

                    <Card className="p-6">
                        <h3 className="text-white font-bold mb-4 flex items-center gap-2"><FileText size={18}/> Documents</h3>
                        <div className="flex items-center gap-4">
                            <div className="flex-1">
                                <Input label="CV / Resume URL" {...register('cv_url')} readOnly />
                            </div>
                            <div className="mt-1">
                                <input type="file" id="cv-upload" hidden accept=".pdf,.doc,.docx" onChange={(e) => handleFileUpload(e, 'cv')} />
                                <Button type="button" variant="outline" onClick={() => document.getElementById('cv-upload')?.click()} leftIcon={<Upload size={16}/>}>
                                    Upload New PDF
                                </Button>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>

            <div className="flex justify-end pt-6">
                <Button type="submit" variant="gradient" size="lg" isLoading={saving} leftIcon={<Save size={20}/>}>
                    Save Changes
                </Button>
            </div>
        </form>
      </div>
    </AdminLayout>
  );
};