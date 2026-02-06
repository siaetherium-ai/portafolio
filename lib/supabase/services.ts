import { supabase } from '../supabase'

// 📦 PROYECTOS
export const projectService = {
  // Obtener todos los proyectos
  async getAll() {
    const { data, error } = await (supabase
      .from('projects') as any)
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data
  },

  // Obtener proyectos destacados
  async getFeatured() {
    const { data, error } = await (supabase
      .from('projects') as any)
      .select('*')
      .eq('featured', true)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data
  },

  // Obtener proyecto por ID
  async getById(id: string) {
    const { data, error } = await (supabase
      .from('projects') as any)
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) throw error
    return data
  },

  // Crear proyecto
  async create(project: any) {
    const { data, error } = await (supabase
      .from('projects') as any)
      .insert([project])
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // Actualizar proyecto
  async update(id: string, updates: any) {
    const { data, error } = await (supabase
      .from('projects') as any)
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // Eliminar proyecto
  async delete(id: string) {
    const { error } = await (supabase
      .from('projects') as any)
      .delete()
      .eq('id', id)
    
    if (error) throw error
    return true
  },

  // Subir imagen de proyecto
  async uploadImage(file: File) {
    const fileExt = file.name.split('.').pop()
    const fileName = `project-${Date.now()}.${fileExt}`
    
    const { data, error } = await supabase.storage
      .from('project-images')
      .upload(fileName, file)
    
    if (error) throw error
    
    // Obtener URL pública
    const { data: { publicUrl } } = supabase.storage
      .from('project-images')
      .getPublicUrl(fileName)
    
    return publicUrl
  }
}

// 📝 BLOG POSTS
export const blogService = {
  async getAll() {
    const { data, error } = await (supabase
      .from('posts') as any)
      .select('*')
      .order('published_at', { ascending: false })
    
    if (error) throw error
    return data
  },

  async getBySlug(slug: string) {
    const { data, error } = await (supabase
      .from('posts') as any)
      .select('*')
      .eq('slug', slug)
      .single()
    
    if (error) throw error
    return data
  },

  async create(post: any) {
    const { data, error } = await (supabase
      .from('posts') as any)
      .insert([post])
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  async update(id: string, updates: any) {
    const { data, error } = await (supabase
      .from('posts') as any)
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  async delete(id: string) {
    const { error } = await (supabase
      .from('posts') as any)
      .delete()
      .eq('id', id)
    
    if (error) throw error
    return true
  }
}

// 📧 MENSAJES DE CONTACTO
export const contactService = {
  async getAll() {
    const { data, error } = await (supabase
      .from('contacts') as any)
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data
  },

  async create(contact: { name: string; email: string; message: string }) {
    const { data, error } = await (supabase
      .from('contacts') as any)
      .insert([contact])
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  async markAsRead(id: string) {
    const { data, error } = await (supabase
      .from('contacts') as any)
      .update({ read: true })
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  async delete(id: string) {
    const { error } = await (supabase
      .from('contacts') as any)
      .delete()
      .eq('id', id)
    
    if (error) throw error
    return true
  }
}

// 👤 PERFIL
export const profileService = {
  async get() {
    const { data, error } = await (supabase
      .from('profile') as any)
      .select('*')
      .limit(1)
      .single()
    
    if (error && error.code !== 'PGRST116') throw error
    return data
  },

  async update(updates: any) {
    const existing = await this.get()
    
    if (existing) {
      const { data, error } = await (supabase
        .from('profile') as any)
        .update(updates)
        .eq('id', existing.id)
        .select()
        .single()
      
      if (error) throw error
      return data
    } else {
      const { data, error } = await (supabase
        .from('profile') as any)
        .insert([updates])
        .select()
        .single()
      
      if (error) throw error
      return data
    }
  },

  async uploadAvatar(file: File) {
    const fileExt = file.name.split('.').pop()
    const fileName = `avatar-${Date.now()}.${fileExt}`
    
    const { data, error } = await supabase.storage
      .from('avatars')
      .upload(fileName, file)
    
    if (error) throw error
    
    const { data: { publicUrl } } = supabase.storage
      .from('avatars')
      .getPublicUrl(fileName)
    
    return publicUrl
  },

  async uploadCV(file: File) {
    const fileExt = file.name.split('.').pop()
    const fileName = `cv-${Date.now()}.${fileExt}`
    
    const { data, error } = await supabase.storage
      .from('cvs')
      .upload(fileName, file)
    
    if (error) throw error
    
    const { data: { publicUrl } } = supabase.storage
      .from('cvs')
      .getPublicUrl(fileName)
    
    return publicUrl
  }
}

// 📊 ESTADÍSTICAS
export const statsService = {
  async getDashboardStats() {
    const [
      projects,
      posts,
      contacts,
      profile
    ] = await Promise.all([
      (supabase.from('projects') as any).select('count', { count: 'exact', head: true }),
      (supabase.from('posts') as any).select('count', { count: 'exact', head: true }),
      (supabase.from('contacts') as any).select('count', { count: 'exact', head: true }),
      (supabase.from('profile') as any).select('*').limit(1).single()
    ])
    
    return {
      projects: projects.count || 0,
      posts: posts.count || 0,
      contacts: contacts.count || 0,
      profile: profile.data
    }
  }
}