
export type UserRole = 'Admin' | 'Manager' | 'Staff';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}

export interface Lead {
  id: string;
  name: string;
  company: string;
  status: 'New' | 'Contacted' | 'Qualified' | 'Lost';
  value: number;
  email: string;
  phone: string;
}

export interface Quotation {
  id: string;
  leadId: string;
  clientName: string;
  amount: number;
  date: string;
  status: 'Draft' | 'Sent' | 'Accepted' | 'Rejected';
}

export interface Order {
  id: string;
  quotationId: string;
  clientName: string;
  total: number;
  status: 'Pending' | 'Processing' | 'Completed' | 'Cancelled';
  date: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  action: string;
  category: 'Login' | 'Data' | 'Security' | 'System';
  details: string;
  ip: string;
}

export interface MarketingCampaign {
  id: string;
  name: string;
  channel: 'Email' | 'WhatsApp';
  status: 'Planned' | 'Active' | 'Completed';
  leadsTargeted: number;
}

export interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end: string;
  description: string;
  attendees: string[];
  type: 'Meeting' | 'Follow-up' | 'Internal';
}

export interface TodoTask {
  id: string;
  title: string;
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low';
  completed: boolean;
  assignedTo: string;
}

export interface DashboardWidget {
  id: string;
  type: 'stats' | 'chart-revenue' | 'chart-leads' | 'transactions' | 'tasks';
  visible: boolean;
  order: number;
}
