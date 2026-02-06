import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Lock, AlertCircle, ChevronLeft, Fingerprint, ScanLine } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { HoloCard } from '../../components/neuro/HoloCard';
import { Input } from '../../components/ui/Input';
import { NeuroButton } from '../../components/neuro/NeuroButton';
import { Button } from '../../components/ui/Button';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Validate email per requirements (Simulated security check)
    if (email !== 'mendezhectorn@gmail.com') {
        // Artificially delay to discourage brute force
        await new Promise(resolve => setTimeout(resolve, 1500));
        setError('Access Denied: Unauthorized Identity Protocol.');
        setLoading(false);
        return;
    }

    try {
        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            setError(error.message);
        } else {
            navigate('/admin');
        }
    } catch (err) {
        setError('Connection interrupted. Retrying handshake failed.');
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-darkMatter relative overflow-hidden">
        {/* Background Quantum Effects */}
        <div className="absolute inset-0 z-0 pointer-events-none">
             <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-900/10 via-darkMatter to-darkMatter" />
             <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-[100px] animate-pulse" />
             <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-[100px] animate-pulse delay-1000" />
             
             {/* Grid overlay */}
             <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>

        <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-full max-w-md p-6 relative z-10"
        >
            <div className="mb-8 text-center relative">
                 <motion.div 
                    initial={{ rotate: -180, scale: 0 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ type: "spring", damping: 20, delay: 0.2 }}
                    className="w-20 h-20 mx-auto bg-gradient-to-br from-cyan-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(0,219,222,0.4)] mb-6 relative group"
                 >
                      <div className="absolute inset-0 bg-white/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                      <Shield className="text-white w-10 h-10 relative z-10" />
                      
                      {/* Scanning effect */}
                      <div className="absolute inset-0 rounded-2xl overflow-hidden">
                        <div className="h-full w-full bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-full animate-[scan_2s_ease-in-out_infinite]" />
                      </div>
                 </motion.div>
                 
                 <h2 className="text-3xl font-display font-bold text-white mb-2 tracking-tight">
                    Nexus <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">Core</span>
                 </h2>
                 <div className="flex items-center justify-center gap-2 text-cyan-500/80 text-xs font-mono tracking-widest uppercase">
                    <Lock size={12} />
                    Secure Access Protocol v2.0
                 </div>
            </div>

            <HoloCard intensity={15} className="p-8 border-t border-white/10 bg-[#0F0F16]/80 backdrop-blur-2xl shadow-2xl">
                 <form onSubmit={handleLogin} className="space-y-6">
                    <AnimatePresence>
                        {error && (
                            <motion.div 
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-xl text-sm flex items-start gap-3"
                            >
                                <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
                                <div>{error}</div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="space-y-4">
                        <Input
                            label="Identity Key (Email)"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoComplete="email"
                            className="bg-black/20 focus:bg-black/40"
                        />
                        <Input
                            label="Security Token (Password)"
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="current-password"
                            className="bg-black/20 focus:bg-black/40"
                        />
                    </div>

                    <div className="pt-2">
                        <NeuroButton 
                            variant="quantum" 
                            fullWidth 
                            loading={loading}
                            onClick={() => {}} // Form handles submit
                            className="h-12 text-sm"
                        >
                            {loading ? 'AUTHENTICATING...' : 'INITIATE SESSION'}
                        </NeuroButton>
                    </div>

                    <div className="flex items-center justify-center gap-2 text-xs text-gray-600 mt-4 font-mono">
                        <ScanLine size={12} />
                        <span>Biometric verification inactive</span>
                    </div>
                 </form>
            </HoloCard>

            <div className="mt-8 text-center">
                <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => navigate('/')} 
                    leftIcon={<ChevronLeft size={14} />}
                    className="text-gray-500 hover:text-white"
                >
                    Return to Public Sector
                </Button>
            </div>
        </motion.div>
    </div>
  );
};