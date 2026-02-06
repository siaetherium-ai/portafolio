import React, { useEffect, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Menu, X, Github, Linkedin, Mail, Shield, Download, Sparkles, LogOut, Phone, MapPin, MessageCircle, Lock } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { cn } from '../lib/utils';
import { Button } from './ui/Button';
import { PERSONAL_PROFILE } from '../lib/constants';
import { ChatWidget } from './ai/ChatWidget';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [session, setSession] = useState<any>(null);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const location = useLocation();
  const navigate = useNavigate();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 20);
  });

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setSession(session));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => setSession(session));
    return () => subscription.unsubscribe();
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleLogout = async () => {
      await supabase.auth.signOut();
      navigate('/');
  };

  return (
    <>
      <motion.nav 
        className={cn(
          "fixed w-full z-50 transition-all duration-300 border-b",
          scrolled 
            ? "bg-[#0A0A0F]/80 backdrop-blur-xl border-white/5 py-4 shadow-2xl" 
            : "bg-transparent border-transparent py-6"
        )}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <Link to="/" className="text-2xl font-display font-bold tracking-tight flex items-center gap-3 group z-50">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 text-white shadow-[0_0_20px_rgba(0,219,222,0.3)]">
                <Sparkles size={18} className="text-white" />
              </div>
              <span className="text-white font-bold tracking-tight group-hover:text-cyan-400 transition-colors">HM<span className="text-cyan-500">.dev</span></span>
            </Link>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1 p-1.5 bg-white/5 rounded-full border border-white/5 backdrop-blur-md">
              {navLinks.map((link) => (
                <Link key={link.path} to={link.path} className="relative px-6 py-2 group">
                  <span className={cn(
                    "relative z-10 text-sm font-medium transition-colors duration-200",
                    location.pathname === link.path ? "text-white" : "text-gray-400 group-hover:text-white"
                  )}>
                    {link.name}
                  </span>
                  {location.pathname === link.path && (
                    <motion.div 
                      layoutId="navbar-indicator"
                      className="absolute inset-0 bg-white/10 rounded-full shadow-inner border border-white/5"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </Link>
              ))}
            </div>

            <div className="hidden md:flex items-center space-x-4">
              <Button variant="glass" size="sm" onClick={() => navigate('/cv-download')} leftIcon={<Download size={16} />}>
                 CV
              </Button>
              
              <div className="flex items-center gap-2 border-l border-white/10 pl-4">
                  {session ? (
                     <>
                        <Link to="/admin">
                            <Button variant="ghost" size="icon" title="Dashboard"><Shield size={18} className="text-cyan-400" /></Button>
                        </Link>
                        <Button variant="ghost" size="icon" onClick={handleLogout} className="text-red-400 hover:text-red-300 hover:bg-red-500/10" title="Logout"><LogOut size={18} /></Button>
                     </>
                  ) : (
                     <Link to="/admin">
                        <Button variant="ghost" size="icon" className="text-gray-500 hover:text-white" title="Admin Login">
                            <Lock size={16} />
                        </Button>
                     </Link>
                  )}
              </div>
            </div>

            {/* Mobile Toggle */}
            <div className="flex md:hidden z-50">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-gray-300 hover:text-white focus:outline-none bg-white/5 rounded-lg border border-white/5"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "100vh" }}
              exit={{ opacity: 0, height: 0 }}
              className="fixed inset-0 top-0 bg-[#0A0A0F]/98 backdrop-blur-xl z-40 md:hidden pt-24"
            >
              <div className="px-4 space-y-4">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.path}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className="block px-6 py-4 rounded-xl text-xl font-display font-medium text-gray-300 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10 transition-all"
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
                
                {session ? (
                   <Link to="/admin" onClick={() => setIsOpen(false)} className="block px-6 py-4 text-cyan-400 font-bold border-t border-white/10 mt-4">Admin Dashboard</Link>
                ) : (
                   <Link to="/admin" onClick={() => setIsOpen(false)} className="block px-6 py-4 text-gray-500 hover:text-white font-medium text-sm border-t border-white/10 mt-4">Admin Login</Link>
                )}
                
                <div className="p-6 mt-4">
                    <Button variant="gradient" className="w-full justify-center h-14 text-lg" onClick={() => navigate('/cv-download')}>Download Resume</Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#050508] pt-24 pb-12 border-t border-white/5 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-1 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent blur-sm" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div className="md:col-span-2">
                <Link to="/" className="text-3xl font-display font-bold text-white mb-6 block">
                    {PERSONAL_PROFILE.shortName}
                </Link>
                <p className="text-gray-500 text-base leading-relaxed max-w-sm mb-8">
                    {PERSONAL_PROFILE.bio}
                </p>
                <div className="flex space-x-4">
                    <a href={PERSONAL_PROFILE.socials.github} target="_blank" className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors border border-white/5"><Github size={20}/></a>
                    <a href={PERSONAL_PROFILE.socials.linkedin} target="_blank" className="p-3 rounded-xl bg-white/5 hover:bg-[#0077b5]/20 text-gray-400 hover:text-[#0077b5] transition-colors border border-white/5"><Linkedin size={20}/></a>
                    <a href={`mailto:${PERSONAL_PROFILE.email}`} className="p-3 rounded-xl bg-white/5 hover:bg-green-500/20 text-gray-400 hover:text-green-400 transition-colors border border-white/5"><Mail size={20}/></a>
                </div>
            </div>
            
            <div>
                <h4 className="font-bold text-white mb-8 tracking-wider text-sm uppercase">Navigation</h4>
                <ul className="space-y-4 text-sm text-gray-500">
                    <li><Link to="/projects" className="hover:text-cyan-400 transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-gray-600 rounded-full"/> Projects</Link></li>
                    <li><Link to="/blog" className="hover:text-cyan-400 transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-gray-600 rounded-full"/> Insights</Link></li>
                    <li><Link to="/contact" className="hover:text-cyan-400 transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-gray-600 rounded-full"/> Contact</Link></li>
                    <li><Link to="/cv-download" className="hover:text-cyan-400 transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-gray-600 rounded-full"/> Resume</Link></li>
                </ul>
            </div>

            <div>
                 <h4 className="font-bold text-white mb-8 tracking-wider text-sm uppercase">Connect</h4>
                 <ul className="space-y-6 text-sm text-gray-500">
                    <li className="flex items-start gap-3">
                        <Phone size={18} className="text-cyan-500 mt-0.5" />
                        <div>
                            <div className="text-xs text-gray-600 mb-1">PHONE</div>
                            <a href={`tel:${PERSONAL_PROFILE.phone}`} className="hover:text-white transition-colors">{PERSONAL_PROFILE.phone}</a>
                        </div>
                    </li>
                    <li className="flex items-start gap-3">
                        <Mail size={18} className="text-cyan-500 mt-0.5" />
                        <div>
                            <div className="text-xs text-gray-600 mb-1">EMAIL</div>
                            <a href={`mailto:${PERSONAL_PROFILE.email}`} className="hover:text-white transition-colors">{PERSONAL_PROFILE.email}</a>
                        </div>
                    </li>
                    <li className="flex items-start gap-3">
                        <MapPin size={18} className="text-cyan-500 mt-0.5" />
                        <div>
                            <div className="text-xs text-gray-600 mb-1">LOCATION</div>
                            <span>{PERSONAL_PROFILE.location}</span>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
          <p>© {new Date().getFullYear()} Héctor Méndez. All rights reserved.</p>
          <div className="flex gap-6">
              <span className="hover:text-gray-400 cursor-pointer">Privacy Policy</span>
              <span className="hover:text-gray-400 cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-background text-gray-100 font-sans selection:bg-cyan-500/30 selection:text-white">
      <Navbar />
      <main className="flex-grow relative z-0">
        <Outlet />
      </main>
      <ChatWidget />
      <Footer />
    </div>
  );
};