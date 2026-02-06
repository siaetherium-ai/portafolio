import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Send, CheckCircle, Phone, Mail, Linkedin, Github, Clock, MapPin, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { SharedCard, CardHeader, CardContent } from '../components/ui/SharedCard';
import { Input, TextArea } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { PERSONAL_PROFILE } from '../lib/constants';

const ContactMethod = ({ icon: Icon, title, desc, action, color }: any) => (
    <SharedCard className="p-0 border-white/5 bg-white/5" variant="flat">
        <div className="p-6 flex items-start gap-4">
            <div className={`p-3 rounded-xl bg-white/5 ${color} text-white`}>
                <Icon size={24} />
            </div>
            <div className="flex-1">
                <h3 className="text-lg font-bold text-white mb-1">{title}</h3>
                <p className="text-sm text-gray-400 mb-4">{desc}</p>
                {action}
            </div>
        </div>
    </SharedCard>
);

export const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const { error } = await (supabase
        .from('contacts') as any)
        .insert([{ ...form, read: false }]);
      if (error) throw error;
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-background pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Get in Touch</h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                Have a project in mind, a question, or just want to connect? I'm always open to discussing new opportunities.
            </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
            {/* Left: Form */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                <SharedCard variant="default" className="p-8 border-primary/20 h-full">
                    <CardHeader className="p-0 mb-8">
                        <h2 className="text-2xl font-bold text-white">Send a Message</h2>
                        <p className="text-gray-400 text-sm">I usually respond within 24 hours.</p>
                    </CardHeader>
                    
                    {status === 'success' ? (
                        <div className="text-center py-12 flex flex-col items-center justify-center h-full">
                            <div className="h-20 w-20 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 mb-6">
                                <CheckCircle size={40} />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                            <p className="text-gray-400 mb-8">Thank you for reaching out. I'll get back to you soon.</p>
                            <Button variant="outline" onClick={() => setStatus('idle')}>Send Another</Button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <Input 
                                    label="Name" 
                                    required 
                                    value={form.name} 
                                    onChange={e => setForm({...form, name: e.target.value})} 
                                />
                                <Input 
                                    label="Email" 
                                    type="email" 
                                    required 
                                    value={form.email} 
                                    onChange={e => setForm({...form, email: e.target.value})} 
                                />
                            </div>
                            <TextArea 
                                label="Message" 
                                rows={6} 
                                required 
                                value={form.message} 
                                onChange={e => setForm({...form, message: e.target.value})} 
                            />
                            <Button 
                                type="submit" 
                                variant="gradient" 
                                className="w-full" 
                                isLoading={status === 'submitting'}
                                rightIcon={<Send size={18} />}
                            >
                                Send Message
                            </Button>
                            {status === 'error' && <p className="text-red-500 text-sm text-center">Failed to send. Please try again.</p>}
                        </form>
                    )}
                </SharedCard>
            </motion.div>

            {/* Right: Direct Contacts */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <ContactMethod 
                    icon={Phone} 
                    title="Direct Call" 
                    desc="For urgent matters or quick chats." 
                    color="bg-green-500"
                    action={
                        <a href={`tel:${PERSONAL_PROFILE.phone}`} className="text-green-400 font-mono hover:underline text-lg font-bold">
                            {PERSONAL_PROFILE.phone}
                        </a>
                    }
                />
                <ContactMethod 
                    icon={Mail} 
                    title="Email" 
                    desc="For detailed inquiries or documentation." 
                    color="bg-blue-500"
                    action={
                        <a href={`mailto:${PERSONAL_PROFILE.email}`} className="text-blue-400 font-mono hover:underline break-all">
                            {PERSONAL_PROFILE.email}
                        </a>
                    }
                />
                
                <div className="grid grid-cols-2 gap-6">
                    <a href={PERSONAL_PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer">
                        <SharedCard variant="interactive" className="p-6 flex flex-col items-center text-center gap-4 bg-[#0077b5]/10 border-[#0077b5]/20">
                            <Linkedin size={32} className="text-[#0077b5]" />
                            <span className="font-bold text-white text-sm">Connect on LinkedIn</span>
                        </SharedCard>
                    </a>
                    <a href={PERSONAL_PROFILE.socials.github} target="_blank" rel="noopener noreferrer">
                        <SharedCard variant="interactive" className="p-6 flex flex-col items-center text-center gap-4 bg-white/5">
                            <Github size={32} className="text-white" />
                            <span className="font-bold text-white text-sm">Check Code</span>
                        </SharedCard>
                    </a>
                </div>

                <div className="pt-6 border-t border-white/5 grid grid-cols-2 gap-4 text-sm text-gray-400">
                    <div className="flex items-center gap-2">
                        <Clock size={16} className="text-primary" />
                        <span>Responds in ~2-12 hours</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <MapPin size={16} className="text-primary" />
                        <span>{PERSONAL_PROFILE.location}</span>
                    </div>
                </div>
            </motion.div>
        </div>
      </div>
    </div>
  );
};