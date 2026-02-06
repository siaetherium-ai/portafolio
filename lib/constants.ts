import { Github, Linkedin, Mail, Phone, MapPin, Globe } from 'lucide-react';

export const PERSONAL_PROFILE = {
  name: "Héctor José Méndez Novas",
  shortName: "Héctor Méndez",
  title: "Desarrollador de Software Junior",
  tagline: "Transformando ideas en código funcional",
  email: "mendezhectorn@gmail.com",
  phone: "+1 (849) 220-4283",
  location: "República Dominicana",
  timezone: "GMT-4 (Atlantic Time)",
  bio: "Desarrollador de software de 22 años con una pasión inquebrantable por crear soluciones tecnológicas innovadoras. Mi enfoque autodidacta me ha permitido dominar tecnologías modernas mientras construyo proyectos prácticos que resuelven problemas reales.",
  philosophy: "Creo que la tecnología debe resolver problemas reales y mejorar la vida de las personas. Cada línea de código es una oportunidad para crear algo significativo.",
  
  socials: {
    linkedin: "https://www.linkedin.com/in/hector-jose-mendez-novas-870386214/",
    github: "https://github.com/siaetherium-ai",
    whatsapp: "https://wa.me/18492204283"
  },
  
  skills: {
    expert: ["HTML", "CSS", "JavaScript", "React"],
    advanced: ["Node.js", "Git", "Tailwind CSS"],
    intermediate: ["TypeScript", "Supabase", "SQL"],
    learning: ["Python", "AI Integration", "DevOps"]
  }
};

export const CONTACT_LINKS = [
  { icon: Phone, label: "Llamar", href: `tel:${PERSONAL_PROFILE.phone}`, color: "text-blue-400" },
  { icon: Mail, label: "Email", href: `mailto:${PERSONAL_PROFILE.email}`, color: "text-green-400" },
  { icon: Linkedin, label: "LinkedIn", href: PERSONAL_PROFILE.socials.linkedin, color: "text-blue-600" },
  { icon: Github, label: "GitHub", href: PERSONAL_PROFILE.socials.github, color: "text-gray-100" },
];