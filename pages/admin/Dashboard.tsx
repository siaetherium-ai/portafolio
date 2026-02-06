import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BarChart3, FileText, Mail, User, FolderKanban, 
  TrendingUp, Download
} from 'lucide-react';
import { motion } from 'framer-motion';
import { supabase } from '../../lib/supabase';
import { statsService } from '../../lib/supabase/services';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import AdminLayout from '../../components/layout/AdminLayout';

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    projects: 0,
    posts: 0,
    contacts: 0,
    unreadContacts: 0,
    profile: null as any
  });
  const [isLoading, setIsLoading] = useState(true);
  const [recentActivity, setRecentActivity] = useState<any[]>([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setIsLoading(true);
      
      const dashboardStats = await statsService.getDashboardStats();
      
      // Get unread contacts
      const { data: contacts } = await (supabase
        .from('contacts') as any)
        .select('*')
        .eq('read', false)
        .limit(10);
      
      // Get recent projects
      const { data: projects } = await (supabase
        .from('projects') as any)
        .select('*')
        .order('created_at', { ascending: false })
        .limit(5);

      // Get recent posts
       const { data: posts } = await (supabase
        .from('posts') as any)
        .select('*')
        .order('created_at', { ascending: false })
        .limit(5);
      
      setStats({
        projects: dashboardStats.projects,
        posts: dashboardStats.posts,
        contacts: dashboardStats.contacts,
        unreadContacts: contacts?.length || 0,
        profile: dashboardStats.profile
      });
      
      // Combine activities
      const activities = [
        ...(projects?.map((p: any) => ({
          type: 'project',
          title: `Created project: ${p.title}`,
          time: new Date(p.created_at).toLocaleDateString(),
          timestamp: new Date(p.created_at).getTime(),
          icon: FolderKanban
        })) || []),
        ...(contacts?.map((c: any) => ({
          type: 'contact',
          title: `New message from ${c.name}`,
          time: new Date(c.created_at).toLocaleDateString(),
          timestamp: new Date(c.created_at).getTime(),
          icon: Mail
        })) || []),
         ...(posts?.map((p: any) => ({
          type: 'post',
          title: `Published post: ${p.title}`,
          time: new Date(p.created_at).toLocaleDateString(),
          timestamp: new Date(p.created_at).getTime(),
          icon: FileText
        })) || [])
      ].sort((a, b) => b.timestamp - a.timestamp).slice(0, 10);

      setRecentActivity(activities);
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const quickActions = [
    {
      title: 'New Project',
      description: 'Add to portfolio',
      icon: FolderKanban,
      action: () => navigate('/admin/projects?create=true'),
      color: 'bg-blue-500'
    },
    {
      title: 'Write Post',
      description: 'Create blog content',
      icon: FileText,
      action: () => navigate('/admin/blog/new'),
      color: 'bg-green-500'
    },
    {
      title: 'Messages',
      description: 'View inbox',
      icon: Mail,
      action: () => navigate('/admin/messages'),
      color: 'bg-purple-500'
    },
    {
      title: 'Profile',
      description: 'Update info',
      icon: User,
      action: () => navigate('/admin/profile'),
      color: 'bg-orange-500'
    }
  ];

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-gray-400 mt-2">Welcome back to your command center.</p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <Card hoverEffect="glow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-400">Projects</p>
                  <p className="text-3xl font-bold mt-2 text-white">{stats.projects}</p>
                </div>
                <div className="p-3 rounded-lg bg-blue-900/30 text-blue-400">
                  <FolderKanban className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card hoverEffect="glow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-400">Blog Posts</p>
                  <p className="text-3xl font-bold mt-2 text-white">{stats.posts}</p>
                </div>
                <div className="p-3 rounded-lg bg-green-900/30 text-green-400">
                  <FileText className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card hoverEffect="glow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-400">Messages</p>
                  <p className="text-3xl font-bold mt-2 text-white">{stats.contacts}</p>
                  {stats.unreadContacts > 0 && (
                    <span className="text-xs text-red-400 flex items-center gap-1 mt-1">
                      <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                      {stats.unreadContacts} unread
                    </span>
                  )}
                </div>
                <div className="p-3 rounded-lg bg-purple-900/30 text-purple-400">
                  <Mail className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card hoverEffect="glow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-400">CV Downloads</p>
                  <p className="text-3xl font-bold mt-2 text-white">1.2k</p>
                  <span className="text-xs text-green-400 flex items-center gap-1 mt-1">
                     <TrendingUp size={12} /> +8% this month
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-orange-900/30 text-orange-400">
                  <Download className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
                <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                        {quickActions.map((action, index) => (
                        <motion.button
                            key={action.title}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={action.action}
                            className="p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-primary/20 transition-all text-left flex flex-col gap-3 group"
                        >
                            <div className={`w-10 h-10 rounded-lg ${action.color} flex items-center justify-center text-white shadow-lg`}>
                                <action.icon size={20} />
                            </div>
                            <div>
                                <h3 className="font-bold text-white group-hover:text-primary transition-colors">{action.title}</h3>
                                <p className="text-xs text-gray-400">{action.description}</p>
                            </div>
                        </motion.button>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                        {recentActivity.length > 0 ? (
                        recentActivity.map((activity, index) => (
                            <div key={index} className="flex items-start gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors">
                                <div className="p-2 rounded-lg bg-surfaceHighlight border border-white/10 text-gray-400">
                                    <activity.icon size={16} />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-white">{activity.title}</p>
                                    <p className="text-xs text-gray-500">{activity.time}</p>
                                </div>
                            </div>
                        ))
                        ) : (
                        <p className="text-gray-500 text-center py-8">No recent activity</p>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
export { Dashboard };