import { createClient } from '@supabase/supabase-js';
import { Database } from '../types/database.types';

// Credentials provided in the prompt
const supabaseUrl = 'https://waphybsycgfkxzsntich.supabase.co';
const supabaseAnonKey = 'sb_publishable_WucAvgUAd2EkgRbRPqvEGw_XQ_nic5Q';

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  },
  db: {
    schema: 'public'
  },
  global: {
    headers: {
      'x-application-name': 'hector-portfolio'
    }
  }
});

// Helper for image uploads (Legacy support, though services.ts is preferred now)
export const uploadImage = async (file: File, bucket: 'project-images' | 'avatars' | 'cvs'): Promise<string | null> => {
  try {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { error: uploadError } = await supabase.storage.from(bucket).upload(filePath, file);

    if (uploadError) {
      console.error('Error uploading image:', uploadError);
      throw uploadError;
    }

    const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);
    return data.publicUrl;
  } catch (error) {
    console.error('Upload failed', error);
    return null;
  }
};