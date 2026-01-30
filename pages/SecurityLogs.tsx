
import React, { useState } from 'react';
import { Shield, Search, Filter, AlertTriangle, UserCheck, Database, Server } from 'lucide-react';
import { ActivityLog } from '../types';

const SecurityLogs: React.FC = () => {
  const [logs] = useState<ActivityLog[]>([
    { id: '1', timestamp: '2024-05-25 14:22:01', userId: 'usr_01', userName: 'Admin User', action: 'System Login', category: 'Login', details: 'Successful login via Google Authenticator', ip: '192.168.1.1' },
    { id: '2', timestamp: '2024-05-25 14:35:12', userId: 'usr_01', userName: 'Admin User', action: 'Update Lead', category: 'Data', details: 'Updated Lead ID: L002 status to Qualified', ip: '192.168.1.1' },
    { id: '3', timestamp: '2024-05-25 15:10:44', userId: 'usr_02', userName: 'Sarah Jenkins', action: 'Failed Login', category: 'Security', details: 'Invalid 2FA code entered', ip: '10.0.4.152' },
    { id: '4', timestamp: '2024-05-25 16:05:30', userId: 'system', userName: 'Automation', action: 'Email Reminder', category: 'System', details: 'Automated follow-up sent to Lead ID: L009', ip: 'localhost' },
    { id: '5', timestamp: '2024-05-25 16:45:00', userId: 'usr_01', userName: 'Admin User', action: 'Delete Quotation', category: 'Data', details: 'Deleted draft quotation Q-8822', ip: '192.168.1.1' },
  ]);

  const getCategoryIcon = (category: string) => {
    switch(category) {
      case 'Login': return <UserCheck className="text-blue-500" size={16} />;
      case 'Data': return <Database className="text-emerald-500" size={16} />;
      case 'Security': return <AlertTriangle className="text-red-500" size={16} />;
      case 'System': return <Server className="text-slate-500" size={16} />;
      default: return <Shield size={16} />;
    }
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Security & Activity Logs</h1>
          <p className="text-slate-500">Real-time monitoring of all system actions and access attempts.</p>
        </div>
        <div className="flex gap-3">
          <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50">
            <Filter size={18} className="text-slate-500" />
          </button>
          <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800">
            Export Audit Log
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-[300px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Filter logs by user, action, or details..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 font-semibold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="px-6 py-4">Timestamp</th>
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Action</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Details</th>
                <th className="px-6 py-4">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-slate-500 font-mono text-[12px]">{log.timestamp}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold">
                        {log.userName[0]}
                      </div>
                      <span className="font-medium text-slate-900">{log.userName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-900 font-medium">{log.action}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {getCategoryIcon(log.category)}
                      <span>{log.category}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-500 max-w-xs truncate">{log.details}</td>
                  <td className="px-6 py-4 font-mono text-slate-400 text-xs">{log.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center text-xs text-slate-500 font-medium">
          <span>Showing 5 of 1,248 logs</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-white border border-slate-200 rounded hover:bg-slate-50">Prev</button>
            <button className="px-3 py-1 bg-white border border-slate-200 rounded hover:bg-slate-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityLogs;
