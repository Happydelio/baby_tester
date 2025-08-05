import React, { useState } from 'react';
import { Plus, Lightbulb, Target, ArrowRight, Trash2, Edit2 } from 'lucide-react';
import { Project } from '../../types';
import { generateMVPSummary, generateDevelopmentSteps, generateDailyTodos } from '../../utils/mockAI';

interface IdeasViewProps {
  projects: Project[];
  onProjectCreate: (project: Project) => void;
  onProjectDelete: (projectId: string) => void;
}

export const IdeasView: React.FC<IdeasViewProps> = ({ projects, onProjectCreate, onProjectDelete }) => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newIdea, setNewIdea] = useState('');
  const [ideaTitle, setIdeaTitle] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCreateProject = async () => {
    if (!newIdea.trim() || !ideaTitle.trim()) return;
    
    setIsProcessing(true);
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mvpSummary = generateMVPSummary(newIdea);
    const developmentSteps = generateDevelopmentSteps(newIdea, mvpSummary);
    
    const newProject: Project = {
      id: Date.now().toString(),
      title: ideaTitle,
      description: `Project based on: ${newIdea.substring(0, 100)}...`,
      rawIdea: newIdea,
      mvpSummary,
      developmentSteps,
      todos: [],
      progress: 0,
      deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      collaborators: [
        {
          id: '1',
          name: 'John Doe',
          email: 'john@example.com',
          role: 'owner',
          avatar: ''
        }
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'planning'
    };

    // Generate initial todos
    const todos = generateDailyTodos(newProject);
    newProject.todos = todos;
    
    onProjectCreate(newProject);
    setShowCreateForm(false);
    setNewIdea('');
    setIdeaTitle('');
    setIsProcessing(false);
  };

  const ideaProjects = projects.filter(p => p.status === 'planning');
  const inProgressProjects = projects.filter(p => p.status === 'in-progress');

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Ideas & Projects</h1>
          <p className="text-gray-600 mt-1">Transform your raw ideas into actionable project plans</p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 flex items-center space-x-2 shadow-lg"
        >
          <Plus className="h-5 w-5" />
          <span>New Idea</span>
        </button>
      </div>

      {/* Create Idea Form */}
      {showCreateForm && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-lg">
          <div className="flex items-center space-x-2 mb-4">
            <Lightbulb className="h-5 w-5 text-yellow-500" />
            <h2 className="text-lg font-semibold text-gray-900">Share Your Idea</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Project Title
              </label>
              <input
                type="text"
                value={ideaTitle}
                onChange={(e) => setIdeaTitle(e.target.value)}
                placeholder="Give your idea a catchy name..."
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Raw Idea Description
              </label>
              <textarea
                value={newIdea}
                onChange={(e) => setNewIdea(e.target.value)}
                placeholder="Describe your idea in detail. Don't worry about structure - just brain dump everything! The AI will help organize it into an actionable plan..."
                className="w-full border border-gray-300 rounded-lg px-3 py-3 h-32 resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={handleCreateProject}
                disabled={!newIdea.trim() || !ideaTitle.trim() || isProcessing}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
              >
                {isProcessing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                    <span>AI Processing...</span>
                  </>
                ) : (
                  <>
                    <Target className="h-4 w-4" />
                    <span>Generate MVP Plan</span>
                  </>
                )}
              </button>
              
              <button
                onClick={() => setShowCreateForm(false)}
                className="text-gray-600 hover:text-gray-900 px-4 py-2 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Ideas in Planning */}
      {ideaProjects.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Lightbulb className="h-5 w-5 text-yellow-500 mr-2" />
            Ideas in Planning ({ideaProjects.length})
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ideaProjects.map((project) => (
              <div key={project.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">{project.title}</h3>
                  <div className="flex items-center space-x-2">
                    <button className="text-gray-400 hover:text-blue-600 transition-colors">
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={() => onProjectDelete(project.id)}
                      className="text-gray-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{project.rawIdea}</p>
                
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-3 mb-4">
                  <p className="text-sm text-blue-900 font-medium mb-1">AI MVP Summary:</p>
                  <p className="text-xs text-blue-800 line-clamp-2">{project.mvpSummary}</p>
                </div>
                
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{project.developmentSteps.length} development steps</span>
                  <button className="text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-1">
                    <span>Start Project</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Active Projects */}
      {inProgressProjects.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Target className="h-5 w-5 text-green-500 mr-2" />
            Active Projects ({inProgressProjects.length})
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {inProgressProjects.map((project) => (
              <div key={project.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow border-l-4 border-l-green-500">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">{project.title}</h3>
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                    In Progress
                  </span>
                </div>
                
                <p className="text-gray-600 text-sm mb-4">{project.description}</p>
                
                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>Due {new Date(project.deadline).toLocaleDateString()}</span>
                  <button className="text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-1">
                    <span>View Project</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {projects.length === 0 && !showCreateForm && (
        <div className="text-center py-12">
          <Lightbulb className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No ideas yet</h3>
          <p className="text-gray-600 mb-6">Start by sharing your first idea and let AI help you turn it into a project</p>
          <button
            onClick={() => setShowCreateForm(true)}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 flex items-center space-x-2 mx-auto"
          >
            <Plus className="h-5 w-5" />
            <span>Share Your First Idea</span>
          </button>
        </div>
      )}
    </div>
  );
};