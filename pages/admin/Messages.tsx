import React, { useState, useEffect } from 'react';
import { Mail, CheckCircle, Trash2, Clock, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../../lib/supabase';
import AdminLayout from '../../components/layout/AdminLayout';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';

export const AdminMessages = () => {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    setLoading(true);
    const { data } = await (supabase
      .from('contacts') as any)
      .select('*')
      .order('created_at', { ascending: false });
    setMessages(data || []);
    setLoading(false);
  };

  const markAsRead = async (id: string) => {
    await (supabase
      .from('contacts') as any)
      .update({ read: true })
      .eq('id', id);
    setMessages(prev => prev.map(m => m.id === id ? { ...m, read: true } : m));
  };

  const deleteMessage = async (id: string) => {
    await (supabase
      .from('contacts') as any)
      .delete()
      .eq('id', id);
    setMessages(prev => prev.filter(m => m.id !== id));
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
           <h1 className="text-3xl font-bold text-white">Inbox</h1>
           <p className="text-gray-400 mt-2">Client inquiries and connections</p>
        </div>

        <div className="grid gap-4">
            <AnimatePresence>
                {loading ? <div className="text-center py-10">Loading frequency channels...</div> : messages.map((msg, i) => (
                    <motion.div 
                        key={msg.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ delay: i * 0.05 }}
                    >
                        <Card className={`p-6 border transition-all ${!msg.read ? 'border-cyan-500/30 bg-cyan-900/10' : 'border-white/5 bg-white/5'}`}>
                            <div className="flex flex-col md:flex-row justify-between gap-4 mb-4">
                                <div className="flex items-center gap-3">
                                    <div className={`p-3 rounded-full ${!msg.read ? 'bg-cyan-500 text-black' : 'bg-gray-700 text-gray-400'}`}>
                                        <User size={20} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-white text-lg">{msg.name}</h3>
                                        <div className="text-sm text-cyan-400 font-mono">{msg.email}</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-gray-500">
                                    <Clock size={12} />
                                    {new Date(msg.created_at).toLocaleString()}
                                </div>
                            </div>
                            
                            <p className="text-gray-300 bg-black/20 p-4 rounded-lg mb-4 text-sm leading-relaxed border border-white/5">
                                {msg.message}
                            </p>

                            <div className="flex justify-end gap-3">
                                {!msg.read && (
                                    <Button size="sm" variant="outline" onClick={() => markAsRead(msg.id)} leftIcon={<CheckCircle size={14} className="text-green-500"/>}>
                                        Mark Read
                                    </Button>
                                )}
                                <Button size="sm" variant="ghost" className="text-red-400 hover:bg-red-500/10" onClick={() => deleteMessage(msg.id)}>
                                    <Trash2 size={16} />
                                </Button>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </AnimatePresence>
            {!loading && messages.length === 0 && (
                <div className="text-center py-20 text-gray-500 border border-dashed border-white/10 rounded-2xl">
                    <Mail size={40} className="mx-auto mb-4 opacity-50" />
                    <p>No messages in the quantum buffer.</p>
                </div>
            )}
        </div>
      </div>
    </AdminLayout>
  );
};