
import React, { useState } from 'react';
import { Plus, Search, Mail, Phone, MoreVertical, Sparkles } from 'lucide-react';
import { Lead } from '../types';
import { summarizeLead } from '../services/geminiService';

const CRM: React.FC = () => {
  const [leads] = useState<Lead[]>([
    { id: '1', name: 'John Miller', company: 'Miller Corp', status: 'Qualified', value: 15000, email: 'john@miller.com', phone: '+123456789' },
    { id: '2', name: 'Sarah Chen', company: 'TechSolutions', status: 'New', value: 5000, email: 'sarah@tech.co', phone: '+987654321' },
    { id: '3', name: 'Robert Fox', company: 'Fox Design', status: 'Contacted', value: 8500, email: 'robert@fox.io', phone: '+4455667788' },
    { id: '4', name: 'Emily Davis', company: 'Build-it Ltd', status: 'Qualified', value: 32000, email: 'emily@buildit.com', phone: '+1122334455' },
    { id: '5', name: 'Michael Sun', company: 'Solaris Energy', status: 'Lost', value: 0, email: 'm.sun@solaris.net', phone: '+9988776655' },
  ]);

  const [analyzingId, setAnalyzingId] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<any>(null);

  const handleAnalyze = async (lead: Lead) => {
    setAnalyzingId(lead.id);
    try {
      const result = await summarizeLead(lead);
      setAnalysis(result);
    } catch (error) {
      console.error(error);
    } finally {
      setAnalyzingId(null);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Leads Management</h1>
          <p className="text-slate-500">Manage your sales pipeline and prospective clients.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-medium shadow-sm transition-all flex items-center gap-2">
          <Plus size={18} />
          Add New Lead
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search leads by name, company, or email..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
          <div className="flex gap-2">
            <select className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none font-medium">
              <option>All Status</option>
              <option>New</option>
              <option>Contacted</option>
              <option>Qualified</option>
              <option>Lost</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 font-semibold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="px-6 py-4">Lead Information</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Potential Value</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4 text-center">AI Insights</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-bold text-slate-900">{lead.name}</p>
                      <p className="text-sm text-slate-500">{lead.company}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight ${
                      lead.status === 'Qualified' ? 'bg-emerald-50 text-emerald-600' :
                      lead.status === 'New' ? 'bg-blue-50 text-blue-600' :
                      lead.status === 'Contacted' ? 'bg-orange-50 text-orange-600' :
                      'bg-slate-100 text-slate-400'
                    }`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-slate-900">
                    {lead.value > 0 ? `$${lead.value.toLocaleString()}` : '-'}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="p-2 bg-slate-50 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Mail size={16} />
                      </button>
                      <button className="p-2 bg-slate-50 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
                        <Phone size={16} />
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button 
                      onClick={() => handleAnalyze(lead)}
                      disabled={analyzingId === lead.id}
                      className="inline-flex items-center gap-2 text-xs font-bold text-purple-600 bg-purple-50 hover:bg-purple-100 px-3 py-1.5 rounded-full transition-all border border-purple-100"
                    >
                      {analyzingId === lead.id ? (
                        <span className="animate-spin h-3 w-3 border-2 border-purple-600 border-t-transparent rounded-full"></span>
                      ) : (
                        <Sparkles size={14} />
                      )}
                      Analyze
                    </button>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-slate-600">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Analysis Results Modal (Simplified) */}
      {analysis && (
        <div className="bg-purple-900 text-white p-6 rounded-2xl shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Sparkles size={120} />
          </div>
          <div className="relative z-10 flex flex-col md:flex-row justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                  analysis.priority === 'High' ? 'bg-red-500' : 'bg-blue-500'
                }`}>
                  {analysis.priority} Priority
                </span>
                <h3 className="text-xl font-bold">AI Strategy Insights</h3>
              </div>
              <p className="text-purple-100 mb-4">{analysis.summary}</p>
              <div className="bg-white/10 p-4 rounded-xl border border-white/10">
                <p className="text-sm font-semibold text-purple-200 uppercase tracking-widest mb-2">Recommended Action</p>
                <p className="text-white italic">"{analysis.strategy}"</p>
              </div>
            </div>
            <div className="flex items-end">
              <button 
                onClick={() => setAnalysis(null)}
                className="bg-white text-purple-900 px-6 py-2 rounded-xl font-bold hover:bg-slate-100 transition-colors"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CRM;
