import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { 
  BarChart3, FolderKanban, FileText, Mail, User, Settings, 
  LogOut, Layers, ChevronRight, Bell, Zap 
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import { Button } from '../ui/Button';

interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/admin/login');
  };

  const menuItems = [
    { path: '/admin', icon: BarChart3, label: 'Dashboard' },
    { path: '/admin/projects', icon: FolderKanban, label: 'Projects' },
    { path: '/admin/blog', icon: FileText, label: 'Content', badge: 'AI' },
    { path: '/admin/messages', icon: Mail, label: 'Messages' },
    { path: '/admin/profile', icon: User, label: 'Profile' },
    { path: '/admin/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="flex h-screen bg-background overflow-hidden font-sans">
      {/* Sidebar */}
      <motion.aside 
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="w-72 bg-surface/50 border-r border-white/5 backdrop-blur-xl flex flex-col z-20 relative hidden md:flex"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
        
        <div className="p-8 relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/20">
                <Layers size={20} className="text-white" />
            </div>
            <div>
                <h1 className="text-lg font-bold text-white leading-none">Nexus</h1>
                <span className="text-xs text-primary font-mono">Admin v2.0</span>
            </div>
          </div>

          <nav className="space-y-2">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 group relative overflow-hidden",
                  location.pathname === item.path || (item.path !== '/admin' && location.pathname.startsWith(item.path))
                    ? "text-white bg-white/5 border border-white/10 shadow-lg" 
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                )}
              >
                {(location.pathname === item.path || (item.path !== '/admin' && location.pathname.startsWith(item.path))) && (
                    <motion.div layoutId="sidebar-active" className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full" />
                )}
                <item.icon size={20} className={cn("relative z-10 transition-colors", location.pathname === item.path ? "text-primary" : "group-hover:text-white")} />
                <span className="font-medium relative z-10">{item.label}</span>
                {item.badge && (
                    <span className="ml-auto text-[10px] font-bold bg-gradient-to-r from-purple-500 to-pink-500 text-white px-2 py-0.5 rounded-full shadow-lg">{item.badge}</span>
                )}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-white/5 relative z-10">
            <div className="flex items-center gap-3 mb-4 px-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-700 to-gray-600 border border-white/20" />
                <div className="flex-1 overflow-hidden">
                    <div className="text-sm font-bold text-white truncate">Héctor Méndez</div>
                    <div className="text-xs text-green-400 flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"/> Online</div>
                </div>
            </div>
            <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 py-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors text-sm font-medium">
                <LogOut size={16} /> Sign Out
            </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
         {/* Background FX */}
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none z-0" />
         <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

         {/* Header */}
         <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-surface/30 backdrop-blur-md sticky top-0 z-30">
             <div className="flex items-center gap-4 text-sm text-gray-400">
                <span className="hidden md:inline">Dashboard</span>
                <ChevronRight size={14} className="hidden md:inline" />
                <span className="text-white capitalize">{location.pathname.split('/').pop() || 'Overview'}</span>
             </div>
             
             <div className="flex items-center gap-4">
                 <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
                     <Bell size={20} />
                     <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-surface" />
                 </button>
                 <Button size="sm" variant="gradient" leftIcon={<Zap size={14}/>}>AI Assistant</Button>
                 
                 {/* Mobile menu button could go here */}
                 <div className="md:hidden">
                    {/* Placeholder for mobile menu toggle */}
                 </div>
             </div>
         </header>

         {/* Content */}
         <div className="flex-1 overflow-y-auto p-4 md:p-8 relative z-10 scrollbar-hide">
            <div className="max-w-7xl mx-auto pb-20">
                {children}
            </div>
         </div>
      </main>
    </div>
  );
};

export default AdminLayout;
