import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  LayoutDashboard, 
  Mail, 
  FileUser, 
  GraduationCap, 
  CalendarRange, 
  Users, 
  LogOut, 
  Trash2, 
  Check, 
  Loader2, 
  ExternalLink,
  Download,
  AlertCircle
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  AreaChart,
  Area,
  CartesianGrid
} from 'recharts';
import { authApi, adminApi } from '@/services/api';
import { toast } from 'sonner';
import { useLocation } from 'wouter';

interface AdminDashboardProps {
  onNavigate: (section: string) => void;
}

export default function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const [loading, setLoading] = useState(true);
  const [, setLocation] = useLocation();
  
  // Tab states
  const [activeTab, setActiveTab] = useState<'overview' | 'messages' | 'careers' | 'internships' | 'workshops' | 'users'>('overview');
  
  // Data states
  const [messages, setMessages] = useState<any[]>([]);
  const [careers, setCareers] = useState<any[]>([]);
  const [internships, setInternships] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [workshops, setWorkshops] = useState<any[]>([]);

  useEffect(() => {
    // Check if token exists and user is an admin
    const currentUser = authApi.getCurrentUser();
    if (authApi.isAuthenticated() && currentUser && currentUser.role === 'admin') {
      fetchDashboardData();
    } else {
      authApi.logout();
      setLocation('/admin/login');
    }
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [msgData, careerData, internData, wsData, userData] = await Promise.all([
        adminApi.getMessages(),
        adminApi.getApplications(),
        adminApi.getInternships(),
        adminApi.getWorkshops(),
        adminApi.getUsers(),
      ]);

      setMessages(msgData || []);
      setCareers(careerData || []);
      setInternships(internData || []);
      setWorkshops(wsData || []);
      setUsers(userData || []);
    } catch (error: any) {
      console.error(error);
      toast.error('Failed to load dashboard data. Sessions may have expired.');
      // Handle logout if unauthorized
      if (error.response?.status === 401 || error.response?.status === 403) {
        handleLogout();
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authApi.logout();
    setLocation('/admin/login');
  };

  // Operations
  const handleDeleteMessage = async (id: number) => {
    if (!confirm('Are you sure you want to delete this message?')) return;
    try {
      await adminApi.deleteMessage(id);
      toast.success('Message deleted');
      setMessages(messages.filter(m => m.id !== id));
    } catch (error) {
      toast.error('Failed to delete message');
    }
  };

  const handleDeleteCareer = async (id: number) => {
    if (!confirm('Are you sure you want to delete this application?')) return;
    try {
      await adminApi.deleteCareer(id);
      toast.success('Career application deleted');
      setCareers(careers.filter(c => c.id !== id));
    } catch (error) {
      toast.error('Failed to delete career application');
    }
  };

  const handleUpdateCareerStatus = async (id: number, status: string) => {
    try {
      await adminApi.updateCareerStatus(id, status);
      toast.success('Career status updated');
      setCareers(careers.map(c => c.id === id ? { ...c, status } : c));
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleDeleteInternship = async (id: number) => {
    if (!confirm('Are you sure you want to delete this internship?')) return;
    try {
      await adminApi.deleteInternship(id);
      toast.success('Internship application deleted');
      setInternships(internships.filter(i => i.id !== id));
    } catch (error) {
      toast.error('Failed to delete internship application');
    }
  };

  const handleUpdateInternshipStatus = async (id: number, status: string) => {
    try {
      await adminApi.updateInternshipStatus(id, status);
      toast.success('Internship status updated');
      setInternships(internships.map(i => i.id === id ? { ...i, status } : i));
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleDeleteWorkshop = async (id: number) => {
    if (!confirm('Are you sure you want to delete this workshop registration?')) return;
    try {
      await adminApi.deleteWorkshop(id);
      toast.success('Workshop registration deleted');
      setWorkshops(workshops.filter(w => w.id !== id));
    } catch (error) {
      toast.error('Failed to delete workshop registration');
    }
  };

  const handleUpdateWorkshopStatus = async (id: number, status: string) => {
    try {
      await adminApi.updateWorkshopStatus(id, status);
      toast.success('Workshop registration status updated');
      setWorkshops(workshops.map(w => w.id === id ? { ...w, status } : w));
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  // Analytics Helpers
  const getOverviewData = () => {
    return [
      { name: 'Messages', count: messages.length, fill: '#00E5FF' },
      { name: 'Careers', count: careers.length, fill: '#B026FF' },
      { name: 'Internships', count: internships.length, fill: '#00FF9D' },
      { name: 'Workshops', count: workshops.length, fill: '#FF5C8A' },
    ];
  };

  const getStatusPieData = (list: any[]) => {
    const counts = list.reduce((acc: any, curr: any) => {
      const status = curr.status || 'pending';
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    }, {});

    const colors: Record<string, string> = {
      pending: '#FFA726',
      registered: '#FFA726',
      reviewed: '#29B6F6',
      confirmed: '#29B6F6',
      shortlisted: '#66BB6A',
      approved: '#66BB6A',
      attended: '#9CCC65',
      rejected: '#EF5350',
      cancelled: '#B0BEC5'
    };

    return Object.keys(counts).map(key => ({
      name: key.toUpperCase(),
      value: counts[key],
      color: colors[key] || '#78909C'
    }));
  };

  const getTimelineData = () => {
    const dailyCounts: Record<string, number> = {};
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      return d.toISOString().split('T')[0];
    }).reverse();

    last7Days.forEach(date => {
      dailyCounts[date] = 0;
    });

    const addItems = (list: any[]) => {
      list.forEach(item => {
        const itemDate = item.created_at || item.createdAt;
        if (itemDate) {
          const dateStr = new Date(itemDate).toISOString().split('T')[0];
          if (dailyCounts[dateStr] !== undefined) {
            dailyCounts[dateStr]++;
          }
        }
      });
    };

    addItems(messages);
    addItems(careers);
    addItems(internships);
    addItems(workshops);

    return last7Days.map(date => ({
      date: new Date(date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      submissions: dailyCounts[date]
    }));
  };

  const getDomainPieData = () => {
    const counts = internships.reduce((acc: any, curr: any) => {
      const domain = curr.domain || 'Unknown';
      acc[domain] = (acc[domain] || 0) + 1;
      return acc;
    }, {});

    const colors = ['#00E5FF', '#B026FF', '#00FF9D', '#FF5C8A', '#FFC107', '#4CAF50'];

    return Object.keys(counts).map((key, index) => ({
      name: key,
      value: counts[key],
      color: colors[index % colors.length]
    }));
  };



  // Render Dashboard
  return (
    <div className="min-h-screen bg-[#fafbff] text-slate-800 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white text-slate-800 flex-shrink-0 flex flex-col border-r border-slate-100">
        <div className="p-6 flex items-center gap-3 border-b border-slate-100">
          <div className="p-2 bg-violet-600 rounded-xl">
            <LayoutDashboard size={20} className="text-white" />
          </div>
          <span className="font-bold text-lg font-[Space_Grotesk] text-slate-900">Admin Panel</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          <button
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'overview' ? 'bg-violet-50 text-violet-600 font-semibold shadow-sm' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <LayoutDashboard size={18} />
            <span>Overview</span>
          </button>
          
          <button
            onClick={() => setActiveTab('messages')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'messages' ? 'bg-violet-50 text-violet-600 font-semibold shadow-sm' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Mail size={18} />
            <span>Contact Messages</span>
            {messages.length > 0 && (
              <span className="ml-auto bg-violet-100 text-violet-600 px-2 py-0.5 rounded-full text-xs font-semibold">
                {messages.length}
              </span>
            )}
          </button>
          
          <button
            onClick={() => setActiveTab('careers')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'careers' ? 'bg-violet-50 text-violet-600 font-semibold shadow-sm' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <FileUser size={18} />
            <span>Careers</span>
            {careers.length > 0 && (
              <span className="ml-auto bg-violet-100 text-violet-600 px-2 py-0.5 rounded-full text-xs font-semibold">
                {careers.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('internships')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'internships' ? 'bg-violet-50 text-violet-600 font-semibold shadow-sm' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <GraduationCap size={18} />
            <span>Internships</span>
            {internships.length > 0 && (
              <span className="ml-auto bg-violet-100 text-violet-600 px-2 py-0.5 rounded-full text-xs font-semibold">
                {internships.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('workshops')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'workshops' ? 'bg-violet-50 text-violet-600 font-semibold shadow-sm' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <CalendarRange size={18} />
            <span>Workshops</span>
            {workshops.length > 0 && (
              <span className="ml-auto bg-violet-100 text-violet-600 px-2 py-0.5 rounded-full text-xs font-semibold">
                {workshops.length}
              </span>
            )}
          </button>
          
          <button
            onClick={() => setActiveTab('users')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'users' ? 'bg-violet-50 text-violet-600 font-semibold shadow-sm' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Users size={18} />
            <span>Users</span>
          </button>
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-rose-500 hover:bg-rose-50 hover:text-rose-600 transition-all"
          >
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        {loading ? (
          <div className="h-full flex items-center justify-center flex-col gap-4">
            <Loader2 className="h-10 w-10 animate-spin text-violet-600" />
            <p className="text-slate-500 font-medium">Fetching dashboard data...</p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold font-[Space_Grotesk] text-slate-900">
                  {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Overview
                </h1>
                <p className="text-slate-500">Welcome to the Exposys Admin Portal.</p>
              </div>
              <Button 
                onClick={fetchDashboardData} 
                variant="outline" 
                className="flex items-center gap-2 border-slate-200 hover:bg-slate-50 rounded-xl"
              >
                Refresh Data
              </Button>
            </div>

            {/* TAB: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* Stat Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="p-6 border border-slate-100 shadow-sm flex items-center gap-4 rounded-2xl bg-white">
                    <div className="p-4 bg-cyan-100 rounded-xl text-cyan-600">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 font-medium">Contact Messages</p>
                      <h3 className="text-2xl font-bold text-slate-900">{messages.length}</h3>
                    </div>
                  </Card>

                  <Card className="p-6 border border-slate-100 shadow-sm flex items-center gap-4 rounded-2xl bg-white">
                    <div className="p-4 bg-purple-100 rounded-xl text-purple-600">
                      <FileUser size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 font-medium">Job Applications</p>
                      <h3 className="text-2xl font-bold text-slate-900">{careers.length}</h3>
                    </div>
                  </Card>

                  <Card className="p-6 border border-slate-100 shadow-sm flex items-center gap-4 rounded-2xl bg-white">
                    <div className="p-4 bg-emerald-100 rounded-xl text-emerald-600">
                      <GraduationCap size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 font-medium">Internship Apps</p>
                      <h3 className="text-2xl font-bold text-slate-900">{internships.length}</h3>
                    </div>
                  </Card>

                  <Card className="p-6 border border-slate-100 shadow-sm flex items-center gap-4 rounded-2xl bg-white">
                    <div className="p-4 bg-rose-100 rounded-xl text-rose-600">
                      <CalendarRange size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 font-medium">Workshop Registrations</p>
                      <h3 className="text-2xl font-bold text-slate-900">{workshops.length}</h3>
                    </div>
                  </Card>
                </div>

                {/* Charts Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <Card className="p-6 border border-slate-100 shadow-sm rounded-2xl bg-white">
                    <h3 className="font-bold text-lg mb-6 font-[Space_Grotesk]">Total Responses</h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={getOverviewData()}>
                          <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                          <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                          <Tooltip />
                          <Bar dataKey="count" radius={[8, 8, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </Card>

                  <Card className="p-6 border border-slate-100 shadow-sm rounded-2xl bg-white">
                    <h3 className="font-bold text-lg mb-6 font-[Space_Grotesk]">Careers Breakdown</h3>
                    <div className="h-80 flex items-center justify-center">
                      {careers.length > 0 ? (
                        <div className="w-full h-full relative">
                          <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                              <Pie
                                data={getStatusPieData(careers)}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                              >
                                {getStatusPieData(careers).map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                              </Pie>
                              <Tooltip />
                            </PieChart>
                          </ResponsiveContainer>
                          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                            <span className="text-3xl font-extrabold">{careers.length}</span>
                            <span className="block text-xs text-slate-400">Total</span>
                          </div>
                        </div>
                      ) : (
                        <div className="text-slate-400 text-sm">No applications received yet.</div>
                      )}
                    </div>
                  </Card>
                </div>

                {/* Row 2: Response Trend & Domain Breakdown */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Submission Trend (Area Chart) */}
                  <Card className="p-6 border border-slate-100 shadow-sm rounded-2xl bg-white">
                    <h3 className="font-bold text-lg mb-6 font-[Space_Grotesk]">Submission Trend (Last 7 Days)</h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={getTimelineData()}>
                          <defs>
                            <linearGradient id="colorSubmissions" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4}/>
                              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                          <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} allowDecimals={false} />
                          <Tooltip />
                          <Area type="monotone" dataKey="submissions" stroke="#8b5cf6" strokeWidth={2.5} fillOpacity={1} fill="url(#colorSubmissions)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </Card>

                  {/* Internship Domain Distribution (Pie Chart) */}
                  <Card className="p-6 border border-slate-100 shadow-sm rounded-2xl bg-white">
                    <h3 className="font-bold text-lg mb-6 font-[Space_Grotesk]">Internships by Domain</h3>
                    <div className="h-80 flex items-center justify-center">
                      {internships.length > 0 ? (
                        <div className="w-full h-full relative">
                          <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                              <Pie
                                data={getDomainPieData()}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                              >
                                {getDomainPieData().map((entry: any, index: number) => (
                                  <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                              </Pie>
                              <Tooltip />
                            </PieChart>
                          </ResponsiveContainer>
                          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                            <span className="text-3xl font-extrabold text-slate-800">{internships.length}</span>
                            <span className="block text-xs text-slate-400 font-medium">Total</span>
                          </div>
                        </div>
                      ) : (
                        <div className="text-slate-400 text-sm">No internships received yet.</div>
                      )}
                    </div>
                  </Card>
                </div>
              </div>
            )}

            {/* TAB: CONTACT MESSAGES */}
            {activeTab === 'messages' && (
              <Card className="border border-slate-100 shadow-sm rounded-2xl bg-white overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100">
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Name</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Contact</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Subject</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Message</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Date</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {messages.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="p-8 text-center text-slate-400">No contact messages received.</td>
                        </tr>
                      ) : (
                        messages.map((msg) => (
                          <tr key={msg.id} className="hover:bg-slate-50/50">
                            <td className="p-4 font-semibold text-slate-900">{msg.name}</td>
                            <td className="p-4">
                              <div className="text-xs text-slate-500">{msg.email}</div>
                              {msg.phone && <div className="text-xs text-slate-400">{msg.phone}</div>}
                            </td>
                            <td className="p-4 text-slate-700 font-medium">{msg.subject}</td>
                            <td className="p-4 text-slate-500 max-w-xs truncate" title={msg.message}>{msg.message}</td>
                            <td className="p-4 text-xs text-slate-400">
                              {new Date(msg.created_at).toLocaleDateString()}
                            </td>
                            <td className="p-4 text-right">
                              <Button 
                                variant="ghost" 
                                size="icon"
                                onClick={() => handleDeleteMessage(msg.id)}
                                className="text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-xl"
                              >
                                <Trash2 size={16} />
                              </Button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </Card>
            )}

            {/* TAB: CAREERS */}
            {activeTab === 'careers' && (
              <Card className="border border-slate-100 shadow-sm rounded-2xl bg-white overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100">
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Applicant</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Contact</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Position</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Resume</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Status</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {careers.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="p-8 text-center text-slate-400">No career applications submitted yet.</td>
                        </tr>
                      ) : (
                        careers.map((app) => (
                          <tr key={app.id} className="hover:bg-slate-50/50">
                            <td className="p-4 font-semibold text-slate-900">{app.full_name}</td>
                            <td className="p-4">
                              <div className="text-xs text-slate-500">{app.email}</div>
                              <div className="text-xs text-slate-400">{app.phone}</div>
                            </td>
                            <td className="p-4 text-slate-700 font-medium">{app.position}</td>
                            <td className="p-4">
                              <a 
                                href={`http://localhost:5000${app.resume_url}`} 
                                target="_blank" 
                                rel="noreferrer"
                                className="flex items-center gap-1.5 text-xs text-violet-600 hover:text-violet-800 font-semibold"
                              >
                                <Download size={14} />
                                <span>Download Resume</span>
                              </a>
                            </td>
                            <td className="p-4">
                              <select 
                                value={app.status}
                                onChange={(e) => handleUpdateCareerStatus(app.id, e.target.value)}
                                className={`text-xs font-semibold rounded-full px-2.5 py-1 border transition-colors ${
                                  app.status === 'pending' ? 'bg-amber-50 text-amber-600 border-amber-200' :
                                  app.status === 'reviewed' ? 'bg-sky-50 text-sky-600 border-sky-200' :
                                  app.status === 'shortlisted' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' :
                                  'bg-rose-50 text-rose-600 border-rose-200'
                                }`}
                              >
                                <option value="pending">Pending</option>
                                <option value="reviewed">Reviewed</option>
                                <option value="shortlisted">Shortlisted</option>
                                <option value="rejected">Rejected</option>
                              </select>
                            </td>
                            <td className="p-4 text-right">
                              <Button 
                                variant="ghost" 
                                size="icon"
                                onClick={() => handleDeleteCareer(app.id)}
                                className="text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-xl"
                              >
                                <Trash2 size={16} />
                              </Button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </Card>
            )}

            {/* TAB: INTERNSHIPS */}
            {activeTab === 'internships' && (
              <Card className="border border-slate-100 shadow-sm rounded-2xl bg-white overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100">
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Applicant</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Education</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Domain / Duration</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Resume</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Status</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {internships.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="p-8 text-center text-slate-400">No internship applications yet.</td>
                        </tr>
                      ) : (
                        internships.map((app) => (
                          <tr key={app.id} className="hover:bg-slate-50/50">
                            <td className="p-4">
                              <div className="font-semibold text-slate-900">{app.full_name}</div>
                              <div className="text-xs text-slate-400">{app.email} | {app.phone}</div>
                            </td>
                            <td className="p-4 text-slate-700">{app.education}</td>
                            <td className="p-4">
                              <span className="font-medium text-slate-800">{app.domain}</span>
                              <div className="text-xs text-slate-400">{app.duration}</div>
                            </td>
                            <td className="p-4">
                              <a 
                                href={`http://localhost:5000${app.resume_url}`} 
                                target="_blank" 
                                rel="noreferrer"
                                className="flex items-center gap-1.5 text-xs text-violet-600 hover:text-violet-800 font-semibold"
                              >
                                <Download size={14} />
                                <span>Download Resume</span>
                              </a>
                            </td>
                            <td className="p-4">
                              <select 
                                value={app.status}
                                onChange={(e) => handleUpdateInternshipStatus(app.id, e.target.value)}
                                className={`text-xs font-semibold rounded-full px-2.5 py-1 border transition-colors ${
                                  app.status === 'pending' ? 'bg-amber-50 text-amber-600 border-amber-200' :
                                  app.status === 'approved' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' :
                                  'bg-rose-50 text-rose-600 border-rose-200'
                                }`}
                              >
                                <option value="pending">Pending</option>
                                <option value="approved">Approved</option>
                                <option value="rejected">Rejected</option>
                              </select>
                            </td>
                            <td className="p-4 text-right">
                              <Button 
                                variant="ghost" 
                                size="icon"
                                onClick={() => handleDeleteInternship(app.id)}
                                className="text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-xl"
                              >
                                <Trash2 size={16} />
                              </Button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </Card>
            )}

            {/* TAB: WORKSHOPS */}
            {activeTab === 'workshops' && (
              <Card className="border border-slate-100 shadow-sm rounded-2xl bg-white overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100">
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Attendee</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Education</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Workshop Details</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Status</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {workshops.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="p-8 text-center text-slate-400">No workshop registrations yet.</td>
                        </tr>
                      ) : (
                        workshops.map((ws) => (
                          <tr key={ws.id} className="hover:bg-slate-50/50">
                            <td className="p-4">
                              <div className="font-semibold text-slate-900">{ws.full_name}</div>
                              <div className="text-xs text-slate-400">{ws.email} | {ws.phone}</div>
                            </td>
                            <td className="p-4 text-slate-700">{ws.education}</td>
                            <td className="p-4 text-slate-700 font-medium max-w-xs truncate" title={ws.workshop}>
                              {ws.workshop}
                            </td>
                            <td className="p-4">
                              <select 
                                value={ws.status}
                                onChange={(e) => handleUpdateWorkshopStatus(ws.id, e.target.value)}
                                className={`text-xs font-semibold rounded-full px-2.5 py-1 border transition-colors ${
                                  ws.status === 'registered' ? 'bg-amber-50 text-amber-600 border-amber-200' :
                                  ws.status === 'confirmed' ? 'bg-sky-50 text-sky-600 border-sky-200' :
                                  ws.status === 'attended' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' :
                                  'bg-rose-50 text-rose-600 border-rose-200'
                                }`}
                              >
                                <option value="registered">Registered</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="attended">Attended</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                            </td>
                            <td className="p-4 text-right">
                              <Button 
                                variant="ghost" 
                                size="icon"
                                onClick={() => handleDeleteWorkshop(ws.id)}
                                className="text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-xl"
                              >
                                <Trash2 size={16} />
                              </Button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </Card>
            )}

            {/* TAB: USERS */}
            {activeTab === 'users' && (
              <Card className="border border-slate-100 shadow-sm rounded-2xl bg-white overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100">
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">ID</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Name</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Email</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Phone</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Role</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Created At</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {users.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="p-8 text-center text-slate-400">No users found.</td>
                        </tr>
                      ) : (
                        users.map((usr) => (
                          <tr key={usr.id} className="hover:bg-slate-50/50">
                            <td className="p-4 text-slate-400">#{usr.id}</td>
                            <td className="p-4 font-semibold text-slate-900">{usr.full_name}</td>
                            <td className="p-4 text-slate-600">{usr.email}</td>
                            <td className="p-4 text-slate-500">{usr.phone || 'N/A'}</td>
                            <td className="p-4">
                              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                                usr.role === 'admin' ? 'bg-violet-100 text-violet-700' : 'bg-slate-100 text-slate-600'
                              }`}>
                                {usr.role.toUpperCase()}
                              </span>
                            </td>
                            <td className="p-4 text-xs text-slate-400">
                              {new Date(usr.created_at).toLocaleDateString()}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </Card>
            )}
          </>
        )}
      </main>
    </div>
  );
}
