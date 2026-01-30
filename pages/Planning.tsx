
import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, Users, Plus, CheckCircle2, Circle, MoreHorizontal, CalendarCheck, Share2 } from 'lucide-react';

const Planning: React.FC = () => {
  const [view, setView] = useState<'calendar' | 'tasks'>('calendar');
  
  const events = [
    { id: '1', title: 'Q3 Strategy Meeting', time: '10:00 AM - 11:30 AM', client: 'Tesla Motors', type: 'Meeting' },
    { id: '2', title: 'Product Demo', time: '2:00 PM - 3:00 PM', client: 'Sarah Chen', type: 'Follow-up' },
    { id: '3', title: 'Internal Team Sync', time: '4:30 PM - 5:00 PM', client: 'Nexus Team', type: 'Internal' },
  ];

  const tasks = [
    { id: '1', title: 'Send quotation to Apple Inc.', dueDate: 'Today', priority: 'High', completed: false },
    { id: '2', title: 'Update CRM database with new leads', dueDate: 'Tomorrow', priority: 'Medium', completed: true },
    { id: '3', title: 'Call back Michael Sun regarding Solar Project', dueDate: 'May 28', priority: 'High', completed: false },
    { id: '4', title: 'Prepare monthly sales report', dueDate: 'May 30', priority: 'Low', completed: false },
  ];

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Planning & Tasks</h1>
          <p className="text-slate-500">Stay organized with integrated scheduling and task management.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-all">
            <Share2 size={16} />
            Sync Google Calendar
          </button>
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-medium shadow-sm transition-all">
            <Plus size={18} />
            New Event
          </button>
        </div>
      </div>

      <div className="flex gap-1 p-1 bg-slate-200/50 rounded-2xl w-fit">
        <button 
          onClick={() => setView('calendar')}
          className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${view === 'calendar' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          Calendar
        </button>
        <button 
          onClick={() => setView('tasks')}
          className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${view === 'tasks' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          Tasks
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {view === 'calendar' ? (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-200 flex justify-between items-center">
                <h3 className="font-bold text-lg">Today, May 26 2024</h3>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400"><MoreHorizontal size={18}/></button>
                </div>
              </div>
              <div className="p-0">
                {events.map((event, idx) => (
                  <div key={event.id} className={`flex gap-4 p-6 hover:bg-slate-50 transition-colors border-l-4 ${
                    event.type === 'Meeting' ? 'border-l-blue-500' :
                    event.type === 'Internal' ? 'border-l-purple-500' : 'border-l-emerald-500'
                  } ${idx !== events.length - 1 ? 'border-b border-slate-100' : ''}`}>
                    <div className="w-24 shrink-0 text-sm font-medium text-slate-400">{event.time.split('-')[0]}</div>
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-900">{event.title}</h4>
                      <div className="flex items-center gap-4 mt-2 text-slate-500 text-sm font-medium">
                        <span className="flex items-center gap-1.5"><Users size={14} /> {event.client}</span>
                        <span className="flex items-center gap-1.5"><Clock size={14} /> {event.time}</span>
                      </div>
                    </div>
                    <button className="p-2 text-slate-300 hover:text-slate-600 rounded-lg"><MoreHorizontal size={18}/></button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-200">
                <h3 className="font-bold text-lg">Pending Tasks</h3>
              </div>
              <div className="divide-y divide-slate-100">
                {tasks.map((task) => (
                  <div key={task.id} className="flex items-center gap-4 p-6 hover:bg-slate-50 transition-colors group">
                    <button className="text-slate-300 group-hover:text-blue-500 transition-colors">
                      {task.completed ? <CheckCircle2 className="text-emerald-500" /> : <Circle />}
                    </button>
                    <div className="flex-1">
                      <p className={`font-bold ${task.completed ? 'text-slate-400 line-through' : 'text-slate-900'}`}>{task.title}</p>
                      <div className="flex gap-3 mt-1">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{task.dueDate}</span>
                        <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                          task.priority === 'High' ? 'bg-red-50 text-red-600' :
                          task.priority === 'Medium' ? 'bg-orange-50 text-orange-600' : 'bg-slate-100 text-slate-500'
                        }`}>{task.priority}</span>
                      </div>
                    </div>
                    <button className="p-2 text-slate-300 hover:text-slate-600 rounded-lg"><MoreHorizontal size={18}/></button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl shadow-slate-200">
            <h3 className="font-bold text-lg flex items-center gap-2 mb-4">
              <CalendarCheck className="text-blue-400" />
              Schedule Summary
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-slate-800">
                <span className="text-slate-400 text-sm">Meetings Today</span>
                <span className="font-bold">3</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-800">
                <span className="text-slate-400 text-sm">High Priority Tasks</span>
                <span className="font-bold text-red-400">5</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-slate-400 text-sm">Sync Status</span>
                <span className="flex items-center gap-1.5 text-emerald-400 text-sm font-bold">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Healthy
                </span>
              </div>
            </div>
            <button className="w-full mt-6 bg-blue-600 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all text-sm">
              Quick Schedule Meeting
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h3 className="font-bold mb-4">Upcoming Reminders</h3>
            <div className="space-y-4">
              {[
                { title: 'Quotation Follow-up', time: 'In 2 hours', via: 'WhatsApp' },
                { title: 'Project Kickoff', time: 'Tomorrow', via: 'Email' },
              ].map((rem, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">{rem.title}</p>
                    <p className="text-xs text-slate-500">{rem.time} • via {rem.via}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Planning;
