import React, { useState } from 'react';
import { 
  Save, 
  MessageCircle, 
  Plus, 
  X, 
  CheckCircle, 
  Circle,
  Users,
  Calendar,
  Target,
  MoreHorizontal
} from 'lucide-react';
import { Project, ChatMessage, SideNote } from '../../types';
import { generateAIResponse } from '../../utils/mockAI';

interface ProjectEditorProps {
  project: Project;
  onProjectUpdate: (project: Project) => void;
}

export const ProjectEditor: React.FC<ProjectEditorProps> = ({ project, onProjectUpdate }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'steps' | 'notes' | 'chat'>('overview');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [sideNotes, setSideNotes] = useState<SideNote[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editedProject, setEditedProject] = useState(project);

  const handleSave = () => {
    onProjectUpdate(editedProject);
    setIsEditing(false);
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content: newMessage,
      role: 'user',
      timestamp: new Date().toISOString(),
      projectId: project.id
    };

    setChatMessages(prev => [...prev, userMessage]);
    setNewMessage('');

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: generateAIResponse(newMessage, project.title),
        role: 'assistant',
        timestamp: new Date().toISOString(),
        projectId: project.id
      };
      setChatMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const toggleStepCompletion = (stepId: string) => {
    const updatedSteps = editedProject.developmentSteps.map(step =>
      step.id === stepId ? { ...step, completed: !step.completed } : step
    );
    
    const completedSteps = updatedSteps.filter(step => step.completed).length;
    const progress = Math.round((completedSteps / updatedSteps.length) * 100);
    
    setEditedProject({
      ...editedProject,
      developmentSteps: updatedSteps,
      progress
    });
  };

  const addSideNote = () => {
    const newNote: SideNote = {
      id: Date.now().toString(),
      content: 'New note...',
      position: { x: Math.random() * 300, y: Math.random() * 200 },
      projectId: project.id,
      createdAt: new Date().toISOString()
    };
    setSideNotes(prev => [...prev, newNote]);
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            {isEditing ? (
              <input
                value={editedProject.title}
                onChange={(e) => setEditedProject({ ...editedProject, title: e.target.value })}
                className="text-xl font-bold text-gray-900 border-none outline-none bg-transparent"
              />
            ) : (
              <h1 className="text-xl font-bold text-gray-900">{project.title}</h1>
            )}
            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-1" />
                Due {new Date(project.deadline).toLocaleDateString()}
              </div>
              <div className="flex items-center">
                <Target className="h-4 w-4 mr-1" />
                {project.progress}% Complete
              </div>
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-1" />
                {project.collaborators.length} Members
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            {isEditing ? (
              <>
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                >
                  <Save className="h-4 w-4" />
                  <span>Save</span>
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Edit Project
              </button>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
            <span>Overall Progress</span>
            <span>{project.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${project.progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 px-6">
        <div className="flex space-x-8">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'steps', label: 'Development Steps' },
            { id: 'notes', label: 'Side Notes' },
            { id: 'chat', label: 'AI Assistant' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        {activeTab === 'overview' && (
          <div className="p-6 space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Raw Idea</h3>
                {isEditing ? (
                  <textarea
                    value={editedProject.rawIdea}
                    onChange={(e) => setEditedProject({ ...editedProject, rawIdea: e.target.value })}
                    className="w-full h-32 p-3 border border-gray-300 rounded-lg resize-none"
                    placeholder="Describe your raw idea..."
                  />
                ) : (
                  <p className="text-gray-700 whitespace-pre-wrap">{project.rawIdea}</p>
                )}
              </div>

              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-900 mb-4">MVP Summary</h3>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-blue-800">{project.mvpSummary}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Description</h3>
              {isEditing ? (
                <textarea
                  value={editedProject.description}
                  onChange={(e) => setEditedProject({ ...editedProject, description: e.target.value })}
                  className="w-full h-24 p-3 border border-gray-300 rounded-lg resize-none"
                  placeholder="Project description..."
                />
              ) : (
                <p className="text-gray-700">{project.description}</p>
              )}
            </div>
          </div>
        )}

        {activeTab === 'steps' && (
          <div className="p-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-gray-900">Development Steps</h3>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  + Add Step
                </button>
              </div>
              
              <div className="space-y-4">
                {project.developmentSteps.map((step, index) => (
                  <div key={step.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <button
                        onClick={() => toggleStepCompletion(step.id)}
                        className="mt-1"
                      >
                        {step.completed ? (
                          <CheckCircle className="h-5 w-5 text-green-600" />
                        ) : (
                          <Circle className="h-5 w-5 text-gray-400 hover:text-blue-600" />
                        )}
                      </button>
                      
                      <div className="flex-1">
                        <h4 className={`font-medium ${step.completed ? 'text-green-600 line-through' : 'text-gray-900'}`}>
                          {step.title}
                        </h4>
                        <p className="text-gray-600 text-sm mt-1">{step.description}</p>
                        
                        <div className="flex items-center space-x-4 mt-3 text-xs text-gray-500">
                          <span>Est. {step.estimatedHours}h</span>
                          <span>Step {index + 1}</span>
                        </div>
                      </div>
                      
                      <button className="text-gray-400 hover:text-gray-600">
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="p-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6 min-h-96 relative">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-gray-900">Side Notes</h3>
                <button
                  onClick={addSideNote}
                  className="bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700 transition-colors flex items-center space-x-2"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Note</span>
                </button>
              </div>
              
              {sideNotes.map((note) => (
                <div
                  key={note.id}
                  className="absolute bg-yellow-100 border border-yellow-300 rounded-lg p-3 shadow-sm w-48"
                  style={{ left: note.position.x, top: note.position.y + 80 }}
                >
                  <div className="flex items-start justify-between">
                    <textarea
                      defaultValue={note.content}
                      className="bg-transparent border-none outline-none resize-none text-sm w-full"
                      rows={3}
                    />
                    <button
                      onClick={() => setSideNotes(prev => prev.filter(n => n.id !== note.id))}
                      className="text-gray-400 hover:text-gray-600 ml-2"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
              
              {sideNotes.length === 0 && (
                <div className="flex items-center justify-center h-64 text-gray-500">
                  <div className="text-center">
                    <MessageCircle className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>No side notes yet. Add some thoughts and ideas!</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'chat' && (
          <div className="p-6">
            <div className="bg-white rounded-lg border border-gray-200 h-96 flex flex-col">
              <div className="p-4 border-b border-gray-200">
                <h3 className="font-semibold text-gray-900">AI Assistant</h3>
                <p className="text-sm text-gray-600">Get help with your project development</p>
              </div>
              
              <div className="flex-1 overflow-auto p-4 space-y-4">
                {chatMessages.length === 0 && (
                  <div className="text-center text-gray-500 mt-8">
                    <MessageCircle className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>Start a conversation with the AI assistant</p>
                    <p className="text-sm mt-2">Ask questions about your project, get suggestions, or troubleshoot issues</p>
                  </div>
                )}
                
                {chatMessages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.role === 'user'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                      <p className={`text-xs mt-1 ${
                        message.role === 'user' ? 'text-blue-100' : 'text-gray-500'
                      }`}>
                        {new Date(message.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="p-4 border-t border-gray-200">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Ask the AI assistant..."
                    className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Send
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};