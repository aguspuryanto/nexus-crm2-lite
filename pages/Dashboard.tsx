
import React, { useState } from 'react';
import { 
  Users, 
  TrendingUp, 
  CreditCard, 
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Settings2,
  CheckSquare,
  Plus,
  GripVertical,
  X
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { DashboardWidget } from '../types';

const chartData = [
  { name: 'Jan', sales: 4000, leads: 2400 },
  { name: 'Feb', sales: 3000, leads: 1398 },
  { name: 'Mar', sales: 2000, leads: 9800 },
  { name: 'Apr', sales: 2780, leads: 3908 },
  { name: 'May', sales: 1890, leads: 4800 },
  { name: 'Jun', sales: 2390, leads: 3800 },
];

const stats = [
  { label: 'Total Leads', value: '1,284', change: '+12.5%', icon: Users, color: 'blue' },
  { label: 'Total Revenue', value: '$45,200', change: '+8.2%', icon: TrendingUp, color: 'emerald' },
  { label: 'Orders Processed', value: '154', change: '-2.4%', icon: CreditCard, color: 'orange' },
  { label: 'Marketing Reach', value: '12.4k', change: '+18.7%', icon: Target, color: 'purple' },
];

const Dashboard: React.FC = () => {
  const [isCustomizing, setIsCustomizing] = useState(false);
  const [widgets, setWidgets] = useState<DashboardWidget[]>([
    { id: '1', type: 'stats', visible: true, order: 1 },
    { id: '2', type: 'chart-revenue', visible: true, order: 2 },
    { id: '3', type: 'chart-leads', visible: true, order: 3 },
    { id: '4', type: 'transactions', visible: true, order: 4 },
    { id: '5', type: 'tasks', visible: true, order: 5 },
  ]);

  const toggleWidget = (id: string) => {
    setWidgets(prev => prev.map(w => w.id === id ? { ...w, visible: !w.visible } : w));
  };

  const renderWidget = (widget: DashboardWidget) => {
    if (!widget.visible && !isCustomizing) return null;

    const wrapperClass = `bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden relative ${!widget.visible ? 'opacity-40 grayscale' : ''}`;

    switch (widget.type) {
      case 'stats':
        return (
          <div key={widget.id} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 col-span-full">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-xl bg-${stat.color}-50 text-${stat.color}-600`}>
                    <stat.icon size={24} />
                  </div>
                  <span className={`flex items-center text-xs font-semibold px-2 py-1 rounded-full ${
                    stat.change.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
                  }`}>
                    {stat.change.startsWith('+') ? <ArrowUpRight size={12} className="mr-1" /> : <ArrowDownRight size={12} className="mr-1" />}
                    {stat.change}
                  </span>
                </div>
                <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
              </div>
            ))}
          </div>
        );

      case 'chart-revenue':
        return (
          <div key={widget.id} className={wrapperClass}>
            <div className="p-6">
              <h3 className="text-lg font-bold mb-6">Revenue Growth</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                    <Area type="monotone" dataKey="sales" stroke="#2563eb" fillOpacity={1} fill="url(#colorSales)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        );

      case 'chart-leads':
        return (
          <div key={widget.id} className={wrapperClass}>
            <div className="p-6">
              <h3 className="text-lg font-bold mb-6">Leads Acquisition</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                    <Bar dataKey="leads" fill="#94a3b8" radius={[4, 4, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        );

      case 'transactions':
        return (
          <div key={widget.id} className={`${wrapperClass} lg:col-span-2`}>
            <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-bold text-slate-900">Recent Transactions</h3>
              <button className="text-blue-600 text-sm font-semibold hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-xs font-semibold uppercase tracking-wider">
                    <th className="px-6 py-3">Client</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3">Date</th>
                    <th className="px-6 py-3 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    { name: 'Apple Inc.', status: 'Completed', date: '2 hours ago', amount: '$12,400.00' },
                    { name: 'Tesla Motor', status: 'Pending', date: '5 hours ago', amount: '$8,200.00' },
                    { name: 'Amazon Web', status: 'Processing', date: 'Yesterday', amount: '$24,900.00' },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-slate-400 text-xs">{row.name[0]}</div>
                          <span className="font-medium text-slate-900">{row.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight ${
                          row.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' :
                          row.status === 'Pending' ? 'bg-orange-50 text-orange-600' :
                          'bg-blue-50 text-blue-600'
                        }`}>{row.status}</span>
                      </td>
                      <td className="px-6 py-4 text-slate-500 text-sm">{row.date}</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">{row.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'tasks':
        return (
          <div key={widget.id} className={wrapperClass}>
            <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-bold text-slate-900">Upcoming Tasks</h3>
              <button className="text-slate-400 hover:text-slate-600"><Plus size={18} /></button>
            </div>
            <div className="p-4 space-y-3">
              {[
                { title: 'Follow up with Apple Inc.', time: 'Today, 2:00 PM', priority: 'High' },
                { title: 'Prepare Q3 Proposal', time: 'Tomorrow, 10:00 AM', priority: 'Medium' },
                { title: 'Client Feedback Meeting', time: 'May 28, 4:00 PM', priority: 'High' },
              ].map((task, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                  <div className={`w-2 h-2 rounded-full ${task.priority === 'High' ? 'bg-red-500' : 'bg-orange-400'}`} />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-slate-900">{task.title}</p>
                    <p className="text-xs text-slate-500">{task.time}</p>
                  </div>
                  <CheckSquare size={16} className="text-slate-300 hover:text-blue-500 cursor-pointer" />
                </div>
              ))}
            </div>
          </div>
        );
      
      default: return null;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Personalized Dashboard</h1>
          <p className="text-slate-500">Tailor your overview to see what matters most.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setIsCustomizing(!isCustomizing)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
              isCustomizing ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {isCustomizing ? <X size={16} /> : <Settings2 size={16} />}
            {isCustomizing ? 'Finish Customizing' : 'Customize Layout'}
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-medium shadow-sm transition-all flex items-center gap-2">
            <TrendingUp size={16} />
            Reports
          </button>
        </div>
      </div>

      {isCustomizing && (
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex flex-wrap gap-4 items-center animate-in slide-in-from-top-2">
          <p className="text-sm font-semibold text-blue-900">Toggle widgets:</p>
          {widgets.map(w => (
            <button
              key={w.id}
              onClick={() => toggleWidget(w.id)}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all border ${
                w.visible ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-300 text-slate-500'
              }`}
            >
              {w.type.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ')}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {widgets.sort((a,b) => a.order - b.order).map(renderWidget)}
      </div>
    </div>
  );
};

export default Dashboard;
