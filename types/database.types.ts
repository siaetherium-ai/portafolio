export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      projects: {
        Row: {
          id: string
          title: string
          description: string
          technologies: string[] | null
          repo_url: string | null
          demo_url: string | null
          image_url: string | null
          role: string | null
          challenges: string | null
          featured: boolean | null
          created_at: string
          updated_at: string | null
        }
        Insert: {
          id?: string
          title: string
          description: string
          technologies?: string[] | null
          repo_url?: string | null
          demo_url?: string | null
          image_url?: string | null
          role?: string | null
          challenges?: string | null
          featured?: boolean | null
          created_at?: string
          updated_at?: string | null
        }
        Update: {
          id?: string
          title?: string
          description?: string
          technologies?: string[] | null
          repo_url?: string | null
          demo_url?: string | null
          image_url?: string | null
          role?: string | null
          challenges?: string | null
          featured?: boolean | null
          created_at?: string
          updated_at?: string | null
        }
      }
      posts: {
        Row: {
          id: string
          title: string
          slug: string
          excerpt: string
          content: string
          cover_image: string | null
          tags: string[] | null
          featured: boolean | null
          published_at: string | null
          created_at: string
          updated_at: string | null
        }
        Insert: {
          id?: string
          title: string
          slug: string
          excerpt: string
          content: string
          cover_image?: string | null
          tags?: string[] | null
          featured?: boolean | null
          published_at?: string | null
          created_at?: string
          updated_at?: string | null
        }
        Update: Partial<Database['public']['Tables']['posts']['Insert']>
      }
      contacts: {
        Row: {
          id: string
          name: string
          email: string
          message: string
          read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          email: string
          message: string
          read?: boolean
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['contacts']['Insert']>
      }
      profile: {
        Row: {
          id: string
          name: string | null
          title: string | null
          bio: string | null
          avatar_url: string | null
          cv_url: string | null
          skills: string[] | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          name?: string | null
          title?: string | null
          bio?: string | null
          avatar_url?: string | null
          cv_url?: string | null
          skills?: string[] | null
          updated_at?: string | null
        }
        Update: Partial<Database['public']['Tables']['profile']['Insert']>
      }
    }
  }
}