import React, { useState } from 'react';
import { Header } from './components/Layout/Header';
import { Sidebar } from './components/Layout/Sidebar';
import { DashboardView } from './components/Dashboard/DashboardView';
import { ProjectEditor } from './components/Projects/ProjectEditor';
import { IdeasView } from './components/Ideas/IdeasView';
import { TasksView } from './components/Tasks/TasksView';
import { AIChatView } from './components/AIChat/AIChatView';
import { Project } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';

// Sample data
const initialProjects: Project[] = [
  {
    id: '1',
    title: 'E-commerce Mobile App',
    description: 'A modern mobile shopping app with AI-powered recommendations',
    rawIdea: 'I want to create a mobile app for online shopping that uses AI to recommend products based on user behavior and preferences. The app should have a clean design and smooth user experience.',
    mvpSummary: 'Focus on core shopping functionality: user authentication, product catalog, cart management, and basic recommendation engine. Start with web version before mobile.',
    developmentSteps: [
      {
        id: '1',
        title: 'Project Setup & Architecture',
        description: 'Set up development environment and project structure',
        completed: true,
        estimatedHours: 8,
        order: 1
      },
      {
        id: '2',
        title: 'User Authentication System',
        description: 'Implement login, registration, and user management',
        completed: true,
        estimatedHours: 12,
        order: 2
      },
      {
        id: '3',
        title: 'Product Catalog & Search',
        description: 'Build product listing and search functionality',
        completed: false,
        estimatedHours: 16,
        order: 3
      },
      {
        id: '4',
        title: 'Shopping Cart & Checkout',
        description: 'Implement cart management and payment processing',
        completed: false,
        estimatedHours: 20,
        order: 4
      }
    ],
    todos: [
      {
        id: 'todo-1',
        title: 'Design product card components',
        description: 'Create reusable product card design with image, title, price',
        completed: false,
        priority: 'high',
        dueDate: '2025-01-15',
        projectId: '1',
        createdAt: '2025-01-10T10:00:00Z'
      },
      {
        id: 'todo-2',
        title: 'Set up product database schema',
        description: 'Define database structure for products, categories, inventory',
        completed: true,
        priority: 'medium',
        dueDate: '2025-01-12',
        projectId: '1',
        createdAt: '2025-01-10T11:00:00Z'
      }
    ],
    progress: 45,
    deadline: '2025-03-15',
    collaborators: [
      {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        role: 'owner',
        avatar: ''
      },
      {
        id: '2',
        name: 'Sarah Wilson',
        email: 'sarah@example.com',
        role: 'editor',
        avatar: ''
      }
    ],
    createdAt: '2025-01-01T00:00:00Z',
    updatedAt: '2025-01-10T12:00:00Z',
    status: 'in-progress'
  },
  {
    id: '2',
    title: 'Task Management SaaS',
    description: 'A collaborative task management platform for remote teams',
    rawIdea: 'Build a SaaS platform for task management that helps remote teams collaborate better. Should include real-time updates, team chat, file sharing, and project timelines.',
    mvpSummary: 'Start with basic task creation, assignment, and team collaboration. Focus on clean UI and real-time sync. Add advanced features like analytics later.',
    developmentSteps: [
      {
        id: '1',
        title: 'MVP Planning & Design',
        description: 'Create wireframes and define core features',
        completed: false,
        estimatedHours: 10,
        order: 1
      },
      {
        id: '2',
        title: 'Backend API Development',
        description: 'Build REST API for core functionality',
        completed: false,
        estimatedHours: 25,
        order: 2
      }
    ],
    todos: [],
    progress: 15,
    deadline: '2025-04-30',
    collaborators: [
      {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        role: 'owner',
        avatar: ''
      }
    ],
    createdAt: '2025-01-05T00:00:00Z',
    updatedAt: '2025-01-10T15:00:00Z',
    status: 'planning'
  },
  {
    id: '3',
    title: 'AI Writing Assistant',
    description: 'An AI-powered writing tool that helps improve content quality',
    rawIdea: 'Create an AI writing assistant that helps users write better content by providing suggestions, grammar corrections, and style improvements.',
    mvpSummary: 'Focus on core writing assistance: text analysis, basic suggestions, and simple editor interface. Integrate with popular AI models for text processing.',
    developmentSteps: [
      {
        id: '1',
        title: 'Text Editor Implementation',
        description: 'Build rich text editor with AI integration points',
        completed: false,
        estimatedHours: 18,
        order: 1
      }
    ],
    todos: [
      {
        id: 'todo-3',
        title: 'Research AI writing APIs',
        description: 'Evaluate OpenAI, Claude, and other AI services for writing assistance',
        completed: false,
        priority: 'high',
        dueDate: '2025-01-20',
        projectId: '3',
        createdAt: '2025-01-10T14:00:00Z'
      }
    ],
    progress: 5,
    deadline: '2025-05-15',
    collaborators: [
      {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        role: 'owner',
        avatar: ''
      }
    ],
    createdAt: '2025-01-08T00:00:00Z',
    updatedAt: '2025-01-10T16:00:00Z',
    status: 'planning'
  }
];

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [projects, setProjects] = useLocalStorage<Project[]>('buildboard-projects', initialProjects);

  const handleViewChange = (view: string) => {
    setCurrentView(view);
    setSidebarOpen(false);
    
    // Clear selected project when changing views (except for project-specific views)
    if (!['projects', 'project-editor'].includes(view)) {
      setSelectedProjectId(null);
    }
  };

  const handleProjectSelect = (projectId: string) => {
    setSelectedProjectId(projectId);
    setCurrentView('project-editor');
  };

  const handleProjectUpdate = (updatedProject: Project) => {
    setProjects(prev => prev.map(p => p.id === updatedProject.id ? updatedProject : p));
  };

  const handleProjectCreate = (newProject: Project) => {
    setProjects(prev => [...prev, newProject]);
  };

  const handleProjectDelete = (projectId: string) => {
    setProjects(prev => prev.filter(p => p.id !== projectId));
    if (selectedProjectId === projectId) {
      setSelectedProjectId(null);
      setCurrentView('ideas');
    }
  };

  const selectedProject = selectedProjectId ? projects.find(p => p.id === selectedProjectId) : null;

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView projects={projects} onProjectSelect={handleProjectSelect} />;
      case 'project-editor':
        return selectedProject ? (
          <ProjectEditor project={selectedProject} onProjectUpdate={handleProjectUpdate} />
        ) : (
          <div className="p-6 text-center text-gray-500">Project not found</div>
        );
      case 'ideas':
        return (
          <IdeasView 
            projects={projects} 
            onProjectCreate={handleProjectCreate}
            onProjectDelete={handleProjectDelete}
          />
        );
      case 'tasks':
        return <TasksView projects={projects} onProjectUpdate={handleProjectUpdate} />;
      case 'ai-chat':
        return <AIChatView />;
      case 'team':
        return (
          <div className="p-6 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Team Management</h2>
            <p className="text-gray-600">Team collaboration features coming soon!</p>
          </div>
        );
      case 'analytics':
        return (
          <div className="p-6 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Analytics Dashboard</h2>
            <p className="text-gray-600">Project analytics and insights coming soon!</p>
          </div>
        );
      case 'settings':
        return (
          <div className="p-6 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Settings</h2>
            <p className="text-gray-600">App settings and preferences coming soon!</p>
          </div>
        );
      default:
        return <DashboardView projects={projects} onProjectSelect={handleProjectSelect} />;
    }
  };

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      <Header onMenuToggle={() => setSidebarOpen(!sidebarOpen)} currentView={currentView} />
      
      <div className="flex-1 flex overflow-hidden">
        <Sidebar 
          isOpen={sidebarOpen}
          currentView={currentView}
          onViewChange={handleViewChange}
        />
        
        <main className="flex-1 overflow-auto">
          {renderCurrentView()}
        </main>
      </div>
    </div>
  );
}

export default App;