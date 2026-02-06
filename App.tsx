import React, { useEffect, useState } from 'react';
import { HashRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Projects } from './pages/Projects';
import { Blog } from './pages/Blog';
import { Contact } from './pages/Contact';
import { Login } from './pages/admin/Login';
import { NeuroDashboard } from './pages/admin/NeuroDashboard';
import { AdminProjects } from './pages/admin/Projects';
import { AdminBlog } from './pages/admin/Blog';
import { AdminMessages } from './pages/admin/Messages';
import { AdminProfile } from './pages/admin/Profile';
import { supabase } from './lib/supabase';

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setAuthenticated(!!session);
      setLoading(false);
    };
    checkAuth();
  }, []);

  if (loading) return <div className="flex h-screen items-center justify-center bg-darkMatter text-cyan-500">Initializing Quantum Core...</div>;
  if (!authenticated) return <Navigate to="/admin/login" replace />;

  return children;
};

// CV Download Route Component
const CVDownload: React.FC = () => {
    const navigate = useNavigate();
    
    useEffect(() => {
        const download = async () => {
            try {
                const { data, error } = await supabase.from('profile').select('cv_url').single();
                
                if (error) {
                    console.error("Error fetching CV:", error);
                    alert("Unable to access secure storage.");
                    navigate('/');
                    return;
                }

                // Type cast data to any to bypass strict 'never' check if types aren't perfectly aligned
                const profileData = data as any;

                if (profileData && profileData.cv_url) {
                    window.location.href = profileData.cv_url;
                } else {
                    alert("CV not uploaded yet.");
                    navigate('/');
                }
            } catch (e) {
                console.error(e);
                navigate('/');
            }
        }
        download();
    }, [navigate]);
    
    return <div className="flex h-screen items-center justify-center bg-darkMatter text-white">Accessing Secure Storage...</div>;
}

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<Projects />} />
          <Route path="blog" element={<Blog />} />
          <Route path="contact" element={<Contact />} />
        </Route>

        {/* CV Route */}
        <Route path="/cv-download" element={<CVDownload />} />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<Login />} />
        
        <Route path="/admin" element={<ProtectedRoute><NeuroDashboard /></ProtectedRoute>} />
        <Route path="/admin/projects" element={<ProtectedRoute><AdminProjects /></ProtectedRoute>} />
        <Route path="/admin/blog" element={<ProtectedRoute><AdminBlog /></ProtectedRoute>} />
        <Route path="/admin/messages" element={<ProtectedRoute><AdminMessages /></ProtectedRoute>} />
        <Route path="/admin/profile" element={<ProtectedRoute><AdminProfile /></ProtectedRoute>} />
        
        {/* Redirect unknown admin routes to dashboard */}
        <Route path="/admin/*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </HashRouter>
  );
};

export default App;