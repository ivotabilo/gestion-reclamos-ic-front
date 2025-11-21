export interface ClaimTimelineItem {
  timestamp: string;     // ISO string
  user: string;
  action: string;
  note?: string;
}

export interface InternalComment {
  id?: string;
  user: string;
  message: string;
  createdAt: string;     // ISO string
}

export interface Claim {
  id?: string;
  title: string;
  description: string;
  clientId?: string;
  projectId?: string;
  type?: string;
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  criticity?: 'minor' | 'moderate' | 'critical';
  areaId?: string;
  subareaId?: string;
  status?: string;           // e.g. pending, in_progress, resolved
  attachments?: { name: string; url: string }[];
  timeline?: ClaimTimelineItem[];
  comments?: InternalComment[];
  createdAt?: string;
  updatedAt?: string;
}
