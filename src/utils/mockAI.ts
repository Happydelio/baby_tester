import { Project, DevelopmentStep, Todo } from '../types';

export const generateMVPSummary = (rawIdea: string): string => {
  // Mock AI response
  const summaries = [
    `Based on your idea, here's an MVP approach: Focus on core user authentication, basic ${rawIdea.toLowerCase().includes('chat') ? 'messaging' : 'functionality'}, and a clean interface. Start with essential features only and gather user feedback before expanding.`,
    `Your MVP should prioritize: 1) User onboarding flow, 2) Core feature implementation, 3) Basic analytics, 4) Mobile responsiveness. This gives you a solid foundation to validate your concept quickly.`,
    `For your MVP, I recommend building: A simple landing page, user registration, the main feature workflow, and basic error handling. Keep it minimal but functional to test market fit.`
  ];
  
  return summaries[Math.floor(Math.random() * summaries.length)];
};

export const generateDevelopmentSteps = (rawIdea: string, mvpSummary: string): DevelopmentStep[] => {
  const baseSteps = [
    {
      id: '1',
      title: 'Project Setup & Architecture',
      description: 'Initialize project structure, set up development environment, and define architecture patterns',
      completed: false,
      estimatedHours: 8,
      order: 1
    },
    {
      id: '2',
      title: 'User Authentication System',
      description: 'Implement user registration, login, and session management',
      completed: false,
      estimatedHours: 12,
      order: 2
    },
    {
      id: '3',
      title: 'Core Feature Development',
      description: `Build the main ${rawIdea.toLowerCase().includes('app') ? 'application' : 'feature'} functionality`,
      completed: false,
      estimatedHours: 20,
      order: 3
    },
    {
      id: '4',
      title: 'UI/UX Implementation',
      description: 'Design and implement responsive user interface with good UX patterns',
      completed: false,
      estimatedHours: 16,
      order: 4
    },
    {
      id: '5',
      title: 'Testing & Quality Assurance',
      description: 'Write tests, perform QA, and fix bugs',
      completed: false,
      estimatedHours: 10,
      order: 5
    },
    {
      id: '6',
      title: 'Deployment & Launch',
      description: 'Deploy to production environment and monitor initial launch',
      completed: false,
      estimatedHours: 6,
      order: 6
    }
  ];

  return baseSteps;
};

export const generateDailyTodos = (project: Project): Todo[] => {
  const todoTemplates = [
    'Review project requirements and update documentation',
    'Set up development environment and dependencies',
    'Create wireframes for main user flows',
    'Implement user authentication flow',
    'Design database schema',
    'Build responsive navigation component',
    'Add error handling and validation',
    'Write unit tests for core functions',
    'Optimize performance and loading times',
    'Prepare deployment configuration'
  ];

  return todoTemplates.slice(0, 5).map((title, index) => ({
    id: `todo-${Date.now()}-${index}`,
    title,
    description: `Daily task for ${project.title}`,
    completed: false,
    priority: ['high', 'medium', 'low'][Math.floor(Math.random() * 3)] as 'high' | 'medium' | 'low',
    dueDate: new Date(Date.now() + (index + 1) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    projectId: project.id,
    createdAt: new Date().toISOString()
  }));
};

export const generateAIResponse = (message: string, context?: string): string => {
  const responses = [
    `I understand you're working on "${message}". Based on the context, I'd suggest breaking this down into smaller, manageable tasks. Would you like me to help create a step-by-step plan?`,
    `That's a great question! For "${message}", I recommend starting with the core functionality first. Here's what I would prioritize: 1) Define clear requirements, 2) Create a simple prototype, 3) Test with users early.`,
    `I can help you troubleshoot this. Looking at "${message}", the most common issues are usually related to state management or API integration. Can you share more details about what's not working?`,
    `Excellent idea! "${message}" has good potential. For the MVP, focus on solving one specific problem really well rather than trying to do everything. What's the core problem you're trying to solve?`
  ];
  
  return responses[Math.floor(Math.random() * responses.length)];
};