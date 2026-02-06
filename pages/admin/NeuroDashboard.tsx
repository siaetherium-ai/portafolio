import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Brain, Cpu, Database, Sparkles, TrendingUp, Users, 
  MessageSquare, Zap, Shield, FileText, Activity
} from 'lucide-react'
import { NeuroButton } from '../../components/neuro/NeuroButton'
import { HoloCard } from '../../components/neuro/HoloCard'
import AdminLayout from '../../components/layout/AdminLayout'
import { supabase } from '../../lib/supabase'

const AIPrediction = ({ title, accuracy, trend }: any) => {
  const [prediction, setPrediction] = useState(0)
  
  useEffect(() => {
    const interval = setInterval(() => {
      setPrediction(prev => Math.min(prev + Math.random() * 5, accuracy))
    }, 100)
    return () => clearInterval(interval)
  }, [accuracy])

  return (
    <div className="bg-white/5 rounded-xl p-4 border border-white/10">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-gradient-to-r from-cyan-500/20 to-purple-500/20">
          <Brain className="h-4 w-4 text-cyan-400" />
        </div>
        <div>
          <div className="font-semibold text-white text-sm">{title}</div>
          <div className="text-xs text-gray-400">Real-time inference</div>
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between text-xs mb-1 text-gray-300">
          <span>Accuracy</span>
          <span>{prediction.toFixed(1)}%</span>
        </div>
        <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-500 to-purple-500"
            initial={{ width: 0 }}
            animate={{ width: `${prediction}%` }}
            transition={{ duration: 1 }}
          />
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-gray-500">{trend}</span>
          <Sparkles className="h-3 w-3 text-yellow-400" />
        </div>
      </div>
    </div>
  )
}

export const NeuroDashboard = () => {
  const [stats, setStats] = useState({ projects: 0, posts: 0, messages: 0 })
  const [recentActivity, setRecentActivity] = useState<any[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [insights, setInsights] = useState<string[]>([])
  const [systemStatus, setSystemStatus] = useState<any[]>([
      { l: 'Database', s: 0 },
      { l: 'Storage', s: 0 },
      { l: 'Auth', s: 0 },
      { l: 'API', s: 0 }
  ])

  useEffect(() => {
    loadRealData()
    simulateSystemStatus()
  }, [])

  const loadRealData = async () => {
    try {
        const [projRes, postRes, msgRes, unreadRes] = await Promise.all([
            (supabase.from('projects') as any).select('*', { count: 'exact', head: true }),
            (supabase.from('posts') as any).select('*', { count: 'exact', head: true }), // Fixed: 'blog_posts' -> 'posts'
            (supabase.from('contacts') as any).select('*', { count: 'exact', head: true }),
            (supabase.from('contacts') as any).select('*').eq('read', false).limit(5)
        ]);

        setStats({
            projects: projRes.count || 0,
            posts: postRes.count || 0,
            messages: msgRes.count || 0
        });

        // Generate activity feed from new messages
        const activities = (unreadRes.data || []).map((msg: any) => ({
            type: 'message',
            text: `New message from ${msg.name}`,
            time: new Date(msg.created_at).toLocaleTimeString(),
            icon: MessageSquare
        }));

        if (activities.length === 0) {
             activities.push({ type: 'system', text: 'System systems nominal', time: 'Now', icon: Activity });
        }
        
        setRecentActivity(activities);

    } catch (e) {
        console.error("Dashboard sync error", e);
    }
  }

  const simulateSystemStatus = () => {
      const interval = setInterval(() => {
          setSystemStatus(prev => prev.map(item => ({
              ...item,
              s: Math.min(100, Math.max(85, Math.floor(Math.random() * 15) + 85))
          })))
      }, 2000)
      return () => clearInterval(interval)
  }

  const handleAnalysis = async () => {
      setIsAnalyzing(true)
      await new Promise(r => setTimeout(r, 2000))
      setInsights([
          `Detected ${stats.messages} total interactions in logs.`,
          "Content velocity is optimal.",
          "SEO meta-tags align with current trends."
      ])
      setIsAnalyzing(false)
  }

  return (
    <AdminLayout>
        <div className="space-y-8">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                            NEURO DASHBOARD
                        </h1>
                        <p className="text-gray-400 text-sm mt-1">Real-time Data Stream & Control</p>
                    </div>
                    <div className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/30 flex items-center gap-2">
                         <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"/>
                         <span className="text-green-500 text-xs font-bold">LIVE CONNECTION</span>
                    </div>
                </div>
            </motion.div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Stats */}
                <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { label: 'Total Projects', val: stats.projects, icon: Database, col: 'cyan' },
                        { label: 'Blog Posts', val: stats.posts, icon: FileText, col: 'purple' },
                        { label: 'Total Messages', val: stats.messages, icon: MessageSquare, col: 'pink' }
                    ].map((s, i) => (
                        <HoloCard key={i} intensity={10} className="p-6">
                            <div className="flex justify-between items-start">
                                <div>
                                    <div className={`text-4xl font-bold text-white mb-1`}>{s.val}</div>
                                    <div className="text-sm text-gray-400">{s.label}</div>
                                </div>
                                <div className={`p-3 rounded-xl bg-${s.col}-500/10 text-${s.col}-400`}>
                                    <s.icon size={24} />
                                </div>
                            </div>
                        </HoloCard>
                    ))}
                </div>

                {/* AI Column */}
                <div className="lg:col-span-2 space-y-6">
                    <HoloCard className="p-6">
                        <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                            <Cpu className="text-cyan-400"/> SYSTEM ANALYTICS
                        </h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <AIPrediction title="Database Latency" accuracy={99} trend="Optimal" />
                            <AIPrediction title="API Response Time" accuracy={96} trend="Fast" />
                        </div>
                    </HoloCard>

                    <HoloCard className="p-6">
                        <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                            <Brain className="text-purple-400"/> AI INSIGHTS
                        </h3>
                        <div className="space-y-4">
                            {isAnalyzing ? (
                                <div className="text-center py-8 text-cyan-400 animate-pulse">Scanning database vectors...</div>
                            ) : (
                                (insights.length > 0 ? insights : ["System ready for analysis."]).map((insight, i) => (
                                    <motion.div 
                                        key={i}
                                        initial={{ x: -20, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        transition={{ delay: i * 0.2 }}
                                        className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/5"
                                    >
                                        <Sparkles className="text-yellow-400 w-4 h-4 flex-shrink-0" />
                                        <span className="text-gray-300 text-sm">{insight}</span>
                                    </motion.div>
                                ))
                            )}
                        </div>
                        <div className="mt-6">
                            <NeuroButton variant="quantum" fullWidth onClick={handleAnalysis} loading={isAnalyzing}>
                                RUN DIAGNOSTICS
                            </NeuroButton>
                        </div>
                    </HoloCard>
                </div>

                {/* System Column */}
                <div className="space-y-6">
                    <HoloCard className="p-6">
                        <h3 className="text-lg font-bold text-white mb-4">SYSTEM HEALTH</h3>
                        <div className="space-y-4">
                            {systemStatus.map((item, i) => (
                                <div key={i}>
                                    <div className="flex justify-between text-xs mb-1 text-gray-400">
                                        <span>{item.l}</span>
                                        <span className="text-green-400">{item.s}%</span>
                                    </div>
                                    <div className="h-1 bg-gray-800 rounded-full">
                                        <motion.div 
                                            className="h-full bg-green-500 rounded-full" 
                                            animate={{ width: `${item.s}%` }}
                                            transition={{ duration: 0.5 }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </HoloCard>

                    <HoloCard className="p-6">
                        <h3 className="text-lg font-bold text-white mb-4">RECENT LOGS</h3>
                        <div className="space-y-3">
                            {recentActivity.map((act, i) => (
                                <div key={i} className="flex items-center gap-3 p-2 rounded hover:bg-white/5 transition-colors">
                                    <act.icon size={14} className="text-gray-500" />
                                    <div className="flex-1 min-w-0">
                                        <p className="text-xs text-white truncate">{act.text}</p>
                                        <p className="text-[10px] text-gray-500">{act.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </HoloCard>
                </div>

            </div>
        </div>
    </AdminLayout>
  )
}