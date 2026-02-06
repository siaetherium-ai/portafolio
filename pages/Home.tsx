import React from 'react';
import { HeroCosmic } from '../components/sections/HeroCosmic';
import { ProjectsAR } from '../components/sections/ProjectsAR';
import { SkillsUniverse } from '../components/sections/SkillsUniverse';
import { Experience } from '../components/sections/Experience';
import { Card } from '../components/ui/Card';
import { NeuroButton } from '../components/neuro/NeuroButton';
import { PERSONAL_PROFILE } from '../lib/constants';

export const Home: React.FC = () => {
  return (
    <div className="overflow-hidden bg-darkMatter">
      
      {/* 1. Immersive Hero - The Hook */}
      <HeroCosmic />

      {/* 2. Skills Universe - The Capability */}
      <SkillsUniverse />

      {/* 3. Experience Timeline - The Proof */}
      <Experience />

      {/* 4. AR Projects Gallery - The Work */}
      <ProjectsAR />

      {/* 5. Professional CTA - The Close */}
      <section className="py-32 px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-darkMatter via-[#0F0F1A] to-darkMatter" />
          
          <div className="max-w-5xl mx-auto relative z-10 text-center">
              <Card className="p-12 md:p-20 bg-gradient-to-br from-[#1A1A2E] to-[#0A0A0F] border border-white/5 rounded-3xl shadow-2xl overflow-hidden relative">
                  {/* Decorative Elements */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50" />
                  <div className="absolute -top-24 -right-24 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />
                  <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />

                  <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
                      Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">Innovate?</span>
                  </h2>
                  <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                      I'm currently available for freelance projects and full-time roles. 
                      Let's build something that pushes the boundaries of the web.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row justify-center gap-6">
                      <NeuroButton variant="quantum" size="mega" onClick={() => window.location.href = '/contact'}>
                          START COLLABORATION
                      </NeuroButton>
                      <a href={PERSONAL_PROFILE.socials.linkedin} target="_blank" rel="noreferrer">
                        <NeuroButton variant="hologram" size="mega">
                            VIEW LINKEDIN
                        </NeuroButton>
                      </a>
                  </div>
              </Card>
          </div>
      </section>
    </div>
  );
};