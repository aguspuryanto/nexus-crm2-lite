
import React, { useState } from 'react';
import { Megaphone, Mail, MessageSquare, Send, Sparkles, Plus, Clock } from 'lucide-react';
import { generateMarketingContent } from '../services/geminiService';

const Marketing: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [channel, setChannel] = useState<'Email' | 'WhatsApp'>('Email');
  const [generated, setGenerated] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!topic) return;
    setIsGenerating(true);
    try {
      const content = await generateMarketingContent(topic, channel);
      setGenerated(content || '');
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Marketing Center</h1>
          <p className="text-slate-500">Create automated campaigns and AI-driven content for your leads.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-medium shadow-sm flex items-center gap-2">
          <Plus size={18} />
          New Campaign
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Generator Panel */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="text-purple-600" size={18} />
              AI Copywriter
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Channel</label>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => setChannel('Email')}
                    className={`flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-medium transition-all ${
                      channel === 'Email' ? 'bg-blue-600 text-white' : 'bg-slate-50 text-slate-600 border border-slate-200'
                    }`}
                  >
                    <Mail size={16} />
                    Email
                  </button>
                  <button 
                    onClick={() => setChannel('WhatsApp')}
                    className={`flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-medium transition-all ${
                      channel === 'WhatsApp' ? 'bg-emerald-600 text-white' : 'bg-slate-50 text-slate-600 border border-slate-200'
                    }`}
                  >
                    <MessageSquare size={16} />
                    WhatsApp
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">What are we promoting?</label>
                <textarea 
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. 20% Discount for annual subscriptions, New Feature Launch..."
                  className="w-full h-32 p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
                />
              </div>

              <button 
                onClick={handleGenerate}
                disabled={isGenerating || !topic}
                className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 disabled:bg-slate-300 transition-all"
              >
                {isGenerating ? (
                   <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
                ) : <Sparkles size={18} />}
                Generate Content
              </button>
            </div>
          </div>

          <div className="bg-blue-600 p-6 rounded-2xl text-white shadow-lg shadow-blue-500/20">
            <h4 className="font-bold flex items-center gap-2 mb-2">
              <Clock size={18} />
              Smart Reminders
            </h4>
            <p className="text-blue-100 text-sm mb-4 leading-relaxed">
              Automated reminders are currently tracking 24 stagnant leads. Enable auto-follow up to increase conversion by 14%.
            </p>
            <button className="w-full bg-white text-blue-600 py-2 rounded-xl font-bold text-sm">
              Configure Triggers
            </button>
          </div>
        </div>

        {/* Content Editor Panel */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col">
          <div className="p-4 border-b border-slate-200 flex justify-between items-center">
            <h3 className="font-bold text-slate-900">Campaign Content</h3>
            <div className="flex gap-2">
              <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg"><Clock size={18}/></button>
              <button 
                disabled={!generated}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-xs font-bold disabled:opacity-50 flex items-center gap-2"
              >
                <Send size={14} />
                Send to Campaign
              </button>
            </div>
          </div>
          
          <div className="flex-1 p-6">
            {generated ? (
              <div className="h-full bg-slate-50 border border-slate-100 rounded-2xl p-6 prose prose-slate max-w-none">
                <pre className="whitespace-pre-wrap font-sans text-slate-700 leading-relaxed">
                  {generated}
                </pre>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 p-12 space-y-4">
                <div className="p-4 bg-slate-50 rounded-full">
                  <Megaphone size={48} className="text-slate-200" />
                </div>
                <p className="max-w-xs">Your AI generated content will appear here. Start by describing your campaign on the left.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Marketing;
