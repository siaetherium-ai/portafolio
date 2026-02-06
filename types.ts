export interface Project {
  id: string;
  created_at: string;
  title: string;
  description: string;
  technologies: string[];
  image_url: string;
  repo_url?: string;
  demo_url?: string;
  featured: boolean;
  role?: string;
  challenges?: string;
}

export interface BlogPost {
  id: string;
  created_at: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  tags: string[];
  featured: boolean;
  published_at?: string;
  cover_image?: string;
}

export interface ContactMessage {
  id: string;
  created_at: string;
  name: string;
  email: string;
  message: string;
  read: boolean;
}

export interface Profile {
  id: string;
  name: string;
  title: string;
  bio: string;
  avatar_url?: string;
  cv_url?: string;
  skills: string[];
  updated_at?: string;
}

export interface Certificate {
  id: string;
  title: string;
  institution: string;
  date: string;
  credential_url?: string;
  image_url?: string;
}

export interface Database {
  public: {
    Tables: {
      projects: { Row: Project; Insert: Partial<Project>; Update: Partial<Project> };
      posts: { Row: BlogPost; Insert: Partial<BlogPost>; Update: Partial<BlogPost> };
      contacts: { Row: ContactMessage; Insert: Partial<ContactMessage>; Update: Partial<ContactMessage> };
      profile: { Row: Profile; Insert: Partial<Profile>; Update: Partial<Profile> };
      certificates: { Row: Certificate; Insert: Partial<Certificate>; Update: Partial<Certificate> };
    };
  };
}