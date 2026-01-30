
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import CRM from './pages/CRM';
import Marketing from './pages/Marketing';
import SecurityLogs from './pages/SecurityLogs';
import Planning from './pages/Planning';
import Analytics from './pages/Analytics';
import { User, UserRole } from './types';
import { ShieldCheck, LogIn, Lock, Info } from 'lucide-react';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showTwoFactor, setShowTwoFactor] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [authCode, setAuthCode] = useState('');
  const [error, setError] = useState('');

  // Mock User
  const [user] = useState<User>({
    id: '1',
    name: 'Alex Sterling',
    email: 'alex@nexus-crm.com',
    role: 'Admin',
    avatar: 'https://picsum.photos/seed/alex/200'
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setShowTwoFactor(true);
  };

  const handleVerify2FA = (e: React.FormEvent) => {
    e.preventDefault();
    if (authCode === '123456') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Invalid authenticator code. Try "123456" for demo.');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden p-8 space-y-8">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-500/30">
              <ShieldCheck className="text-white" size={32} />
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">NexusCRM Pro</h1>
            <p className="text-slate-500">Secure Enterprise Portal</p>
          </div>

          {!showTwoFactor ? (
            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Work Email</label>
                <input 
                  type="email" 
                  defaultValue="admin@nexuscrm.pro"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Password</label>
                <input 
                  type="password" 
                  defaultValue="password123"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium"
                />
              </div>
              <button className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-2">
                <LogIn size={20} />
                Continue to Secure Login
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerify2FA} className="space-y-6 animate-in zoom-in-95 duration-300">
              <div className="text-center bg-blue-50 p-4 rounded-2xl border border-blue-100">
                <Lock className="mx-auto text-blue-600 mb-2" size={24} />
                <p className="text-sm font-semibold text-blue-900">Google Authenticator Required</p>
                <p className="text-xs text-blue-600 mt-1">Enter the 6-digit code from your app</p>
              </div>

              <div className="flex flex-col items-center gap-4">
                <input 
                  autoFocus
                  type="text" 
                  maxLength={6}
                  placeholder="000000"
                  value={authCode}
                  onChange={(e) => setAuthCode(e.target.value)}
                  className="w-full text-center text-4xl font-black tracking-[0.5em] py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500"
                />
                {error && <p className="text-red-500 text-xs font-bold">{error}</p>}
              </div>

              <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 flex items-center justify-center gap-2">
                Verify & Login
              </button>

              <div className="flex items-start gap-2 text-slate-400 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <ShieldCheck size={16} className="mt-0.5 shrink-0 text-blue-400" />
                <p className="text-[10px] leading-relaxed">
                  Authentication records including IP and device signature are logged for security compliance.
                </p>
              </div>
            </form>
          )}

          <div className="text-center pt-4">
            <p className="text-slate-400 text-[10px] font-medium uppercase tracking-widest">© 2024 Nexus Operations Inc.</p>
          </div>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'crm': return <CRM />;
      case 'marketing': return <Marketing />;
      case 'planning': return <Planning />;
      case 'analytics': return <Analytics />;
      case 'security': return <SecurityLogs />;
      case 'quotations': return (
        <div className="flex flex-col items-center justify-center min-h-[400px] text-slate-400 space-y-4 bg-white rounded-3xl border border-slate-100">
          <Lock size={48} className="opacity-10" />
          <p className="font-medium">Quotation module is under maintenance</p>
        </div>
      );
      case 'orders': return (
        <div className="flex flex-col items-center justify-center min-h-[400px] text-slate-400 space-y-4 bg-white rounded-3xl border border-slate-100">
          <Lock size={48} className="opacity-10" />
          <p className="font-medium">Orders module is under maintenance</p>
        </div>
      );
      case 'settings': return (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm max-w-2xl">
          <h2 className="text-xl font-bold mb-6">User Profile & Security</h2>
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <img src={user.avatar} className="w-20 h-20 rounded-2xl border-2 border-slate-100" alt="" />
              <div>
                <p className="text-lg font-bold">{user.name}</p>
                <p className="text-slate-500">{user.email}</p>
                <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-xs font-bold uppercase mt-2 inline-block">
                  {user.role} Account
                </span>
              </div>
            </div>
            <div className="pt-6 border-t border-slate-100 grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-xs font-bold text-slate-500 uppercase mb-1">2FA Status</p>
                <p className="text-emerald-600 font-bold flex items-center gap-1">
                   <ShieldCheck size={14} /> Active
                </p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-xs font-bold text-slate-500 uppercase mb-1">Session Expiry</p>
                <p className="text-slate-900 font-bold">24 Hours</p>
              </div>
            </div>
          </div>
        </div>
      );
      default: return <Dashboard />;
    }
  };

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab} 
      user={user}
      onLogout={() => setIsAuthenticated(false)}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
