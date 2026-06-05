import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2 } from 'lucide-react';
import { useLocation } from 'wouter';
import { authApi } from '@/services/api';
import { toast } from 'sonner';

interface AdminLoginProps {
  onNavigate?: (section: string) => void;
}

export default function AdminLogin({ onNavigate }: AdminLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [, setLocation] = useLocation();

  useEffect(() => {
    // If already logged in, redirect to admin dashboard
    const currentUser = authApi.getCurrentUser();
    if (authApi.isAuthenticated() && currentUser && currentUser.role === 'admin') {
      setLocation('/admin');
    }
  }, [setLocation]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const response = await authApi.login({ email, password });
      if (response.user && response.user.role === 'admin') {
        toast.success('Successfully logged in as Admin!');
        setLocation('/admin');
      } else {
        authApi.logout();
        toast.error('Access Denied: Only administrators can access the admin portal.');
      }
    } catch (error: any) {
      console.error(error);
      const errMsg = error.response?.data?.message || 'Invalid login credentials';
      toast.error(errMsg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-gradient-to-tr from-[#f5f8ff] via-[#ebeeef] to-[#f4f7fe] py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Decorative Bright Background Blobs */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-cyan-400/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-violet-400/10 blur-[120px] pointer-events-none" />

      <Card className="w-full max-w-md p-8 bg-white/70 backdrop-blur-2xl border border-white/40 shadow-[0_20px_50px_rgba(8,112,184,0.06)] rounded-3xl text-slate-800 z-10 relative">
        <div className="text-center mb-8">
          {/* Logo / Link back to home */}
          <button 
            onClick={() => onNavigate?.('home')}
            className="inline-block mb-6 hover:opacity-80 transition-opacity"
          >
            <img
              src="https://ik.imagekit.io/njxa1mbn3/63e5f682-62b7-4f65-8735-96474f85d697.png?updatedAt=1779783157289"
              alt="Exposys Data Labs"
              className="h-10 w-auto object-contain mx-auto"
            />
          </button>
          <h2 className="text-3xl font-extrabold font-[Space_Grotesk] bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
            Admin Portal
          </h2>
          <p className="mt-2 text-sm text-slate-500 font-[Outfit]">
            Sign in to manage messages, applications, and analytics
          </p>
        </div>
        <form className="space-y-6" onSubmit={handleLogin}>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2 font-[Space_Grotesk]">Admin Email</label>
            <Input
              type="email"
              id="admin-email-input"
              required
              placeholder="admin@exposys.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="bg-white border-slate-200/80 text-slate-900 placeholder-slate-400 rounded-xl focus:border-cyan-500 focus:ring-cyan-500/10 font-[Outfit] shadow-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2 font-[Space_Grotesk]">Password</label>
            <Input
              type="password"
              id="admin-password-input"
              required
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="bg-white border-slate-200/80 text-slate-900 placeholder-slate-400 rounded-xl focus:border-cyan-500 focus:ring-cyan-500/10 font-[Outfit] shadow-sm"
            />
          </div>

          <Button
            type="submit"
            id="admin-submit-btn"
            disabled={submitting}
            className="w-full bg-gradient-to-r from-violet-600 to-cyan-500 hover:opacity-95 hover:shadow-lg text-white rounded-xl font-bold py-3.5 shadow-md shadow-cyan-500/10 transition-all duration-300 font-[Space_Grotesk]"
          >
            {submitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Authenticating...
              </>
            ) : (
              'Sign In'
            )}
          </Button>
        </form>
      </Card>
    </div>
  );
}
