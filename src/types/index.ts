export interface Project {
  id: string;
  title: string;
  description: string;
  rawIdea: string;
  mvpSummary: string;
  developmentSteps: DevelopmentStep[];
  todos: Todo[];
  progress: number;
  deadline: string;
  collaborators: Collaborator[];
  createdAt: string;
  updatedAt: string;
  status: 'planning' | 'in-progress' | 'review' | 'completed';
}

export interface DevelopmentStep {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  estimatedHours: number;
  order: number;
}

export interface Todo {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  projectId: string;
  createdAt: string;
}

export interface Collaborator {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'editor' | 'viewer';
  avatar: string;
}

export interface ChatMessage {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: string;
  projectId?: string;
}

export interface SideNote {
  id: string;
  content: string;
  position: { x: number; y: number };
  projectId: string;
  createdAt: string;
}