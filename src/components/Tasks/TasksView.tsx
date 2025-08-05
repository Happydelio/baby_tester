import React, { useState } from 'react';
import { 
  CheckSquare, 
  Circle, 
  CheckCircle, 
  Calendar, 
  Clock, 
  AlertTriangle,
  Plus,
  Filter
} from 'lucide-react';
import { Todo, Project } from '../../types';

interface TasksViewProps {
  projects: Project[];
  onProjectUpdate: (project: Project) => void;
}

export const TasksView: React.FC<TasksViewProps> = ({ projects, onProjectUpdate }) => {
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed' | 'overdue'>('all');
  const [selectedProject, setSelectedProject] = useState<string>('all');

  const allTodos = projects.flatMap(project => 
    project.todos.map(todo => ({ ...todo, projectTitle: project.title }))
  );

  const filteredTodos = allTodos.filter(todo => {
    const matchesProject = selectedProject === 'all' || todo.projectId === selectedProject;
    const today = new Date();
    const dueDate = new Date(todo.dueDate);
    
    switch (filter) {
      case 'pending':
        return matchesProject && !todo.completed;
      case 'completed':
        return matchesProject && todo.completed;
      case 'overdue':
        return matchesProject && !todo.completed && dueDate < today;
      default:
        return matchesProject;
    }
  });

  const toggleTodoCompletion = (todoId: string, projectId: string) => {
    const project = projects.find(p => p.id === projectId);
    if (project) {
      const updatedTodos = project.todos.map(todo =>
        todo.id === todoId ? { ...todo, completed: !todo.completed } : todo
      );
      
      onProjectUpdate({
        ...project,
        todos: updatedTodos
      });
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'text-red-600 bg-red-100';
      case 'medium':
        return 'text-yellow-600 bg-yellow-100';
      case 'low':
        return 'text-green-600 bg-green-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date() && !filteredTodos.find(t => t.dueDate === dueDate)?.completed;
  };

  const taskStats = {
    total: allTodos.length,
    completed: allTodos.filter(t => t.completed).length,
    pending: allTodos.filter(t => !t.completed).length,
    overdue: allTodos.filter(t => !t.completed && new Date(t.dueDate) < new Date()).length
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tasks & To-dos</h1>
          <p className="text-gray-600 mt-1">Track and manage all your project tasks</p>
        </div>
        
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
          <Plus className="h-5 w-5" />
          <span>New Task</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center space-x-2">
            <CheckSquare className="h-5 w-5 text-blue-600" />
            <span className="text-sm font-medium text-gray-600">Total Tasks</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-1">{taskStats.total}</p>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center space-x-2">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <span className="text-sm font-medium text-gray-600">Completed</span>
          </div>
          <p className="text-2xl font-bold text-green-600 mt-1">{taskStats.completed}</p>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center space-x-2">
            <Clock className="h-5 w-5 text-yellow-600" />
            <span className="text-sm font-medium text-gray-600">Pending</span>
          </div>
          <p className="text-2xl font-bold text-yellow-600 mt-1">{taskStats.pending}</p>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            <span className="text-sm font-medium text-gray-600">Overdue</span>
          </div>
          <p className="text-2xl font-bold text-red-600 mt-1">{taskStats.overdue}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-4">
            <Filter className="h-5 w-5 text-gray-400" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as any)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
            >
              <option value="all">All Tasks</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
              <option value="overdue">Overdue</option>
            </select>
            
            <select
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
            >
              <option value="all">All Projects</option>
              {projects.map(project => (
                <option key={project.id} value={project.id}>{project.title}</option>
              ))}
            </select>
          </div>
          
          <div className="text-sm text-gray-600">
            Showing {filteredTodos.length} of {allTodos.length} tasks
          </div>
        </div>
      </div>

      {/* Tasks List */}
      <div className="bg-white rounded-lg border border-gray-200">
        {filteredTodos.length === 0 ? (
          <div className="p-8 text-center">
            <CheckSquare className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks found</h3>
            <p className="text-gray-600">
              {filter === 'all' ? 'Create your first project to get started with tasks' : `No ${filter} tasks to show`}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {filteredTodos.map((todo) => (
              <div 
                key={todo.id} 
                className={`p-4 hover:bg-gray-50 transition-colors ${
                  isOverdue(todo.dueDate) ? 'bg-red-50 border-l-4 border-l-red-500' : ''
                }`}
              >
                <div className="flex items-start space-x-3">
                  <button
                    onClick={() => toggleTodoCompletion(todo.id, todo.projectId)}
                    className="mt-1"
                  >
                    {todo.completed ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : (
                      <Circle className="h-5 w-5 text-gray-400 hover:text-blue-600" />
                    )}
                  </button>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className={`font-medium ${
                          todo.completed ? 'text-green-600 line-through' : 'text-gray-900'
                        }`}>
                          {todo.title}
                        </h3>
                        <p className="text-gray-600 text-sm mt-1">{todo.description}</p>
                        
                        <div className="flex items-center space-x-4 mt-3">
                          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                            {todo.projectTitle}
                          </span>
                          
                          <span className={`text-xs px-2 py-1 rounded ${getPriorityColor(todo.priority)}`}>
                            {todo.priority} priority
                          </span>
                          
                          <div className="flex items-center text-xs text-gray-500">
                            <Calendar className="h-3 w-3 mr-1" />
                            Due {new Date(todo.dueDate).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      
                      {isOverdue(todo.dueDate) && (
                        <div className="flex items-center text-red-600 text-sm">
                          <AlertTriangle className="h-4 w-4 mr-1" />
                          Overdue
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};