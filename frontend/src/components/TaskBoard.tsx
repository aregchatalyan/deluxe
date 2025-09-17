'use client';

import { Task } from '@/types';
import { useState } from 'react';
import { Edit, Trash2, Calendar, User } from 'lucide-react';

interface TaskBoardProps {
  tasks: Task[];
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: number) => void;
  onTaskUpdate: (updatedTasks: Task[]) => void;
}

const statusConfig = {
  pending: {
    label: 'Pending',
    color: 'bg-yellow-100 text-yellow-800',
    borderColor: 'border-yellow-200',
  },
  in_progress: {
    label: 'In Progress',
    color: 'bg-blue-100 text-blue-800',
    borderColor: 'border-blue-200',
  },
  completed: {
    label: 'Completed',
    color: 'bg-green-100 text-green-800',
    borderColor: 'border-green-200',
  },
  cancelled: {
    label: 'Cancelled',
    color: 'bg-red-100 text-red-800',
    borderColor: 'border-red-200',
  },
};

const statuses = ['pending', 'in_progress', 'completed', 'cancelled'] as const;

export default function TaskBoard({ tasks, onEditTask, onDeleteTask, onTaskUpdate }: TaskBoardProps) {
  const [draggedTask, setDraggedTask] = useState<Task | null>(null);

  const handleDragStart = (e: React.DragEvent, task: Task) => {
    setDraggedTask(task);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = async (e: React.DragEvent, newStatus: typeof statuses[number]) => {
    e.preventDefault();
    
    if (draggedTask && draggedTask.status !== newStatus) {
      // Optimistic update - update UI immediately
      const updatedTask = { ...draggedTask, status: newStatus };
      const updatedTasks = tasks.map(task => 
        task.id === draggedTask.id ? updatedTask : task
      );
      onTaskUpdate(updatedTasks);
      
      try {
        // Update task status using the API service
        const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
        await fetch(`${API_BASE_URL}/tasks/${draggedTask.id}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
          },
          body: JSON.stringify({ status: newStatus }),
        });
      } catch (error) {
        console.error('Failed to update task status:', error);
        // Revert optimistic update on error
        onTaskUpdate(tasks);
      }
    }
    
    setDraggedTask(null);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date() && new Date(dueDate).toDateString() !== new Date().toDateString();
  };

  const getTasksByStatus = (status: typeof statuses[number]) => {
    return tasks.filter(task => task.status === status);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statuses.map((status) => {
        const statusTasks = getTasksByStatus(status);
        const config = statusConfig[status];
        
        return (
          <div
            key={status}
            className={`bg-white rounded-lg shadow-sm border-2 ${config.borderColor} min-h-[400px]`}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, status)}
          >
            <div className="p-4 border-b border-gray-200">
              <h3 className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
                {config.label} ({statusTasks.length})
              </h3>
            </div>
            
            <div className="p-4 space-y-3">
              {statusTasks.length === 0 ? (
                <p className="text-gray-500 text-sm text-center py-8">
                  No tasks in this status
                </p>
              ) : (
                statusTasks.map((task) => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task)}
                    className="bg-gray-50 rounded-lg p-3 cursor-move hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium text-gray-900 text-sm">{task.title}</h4>
                      <div className="flex space-x-1">
                        <button
                          onClick={() => onEditTask(task)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          <Edit className="h-3 w-3" />
                        </button>
                        <button
                          onClick={() => onDeleteTask(task.id)}
                          className="text-gray-400 hover:text-red-600"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                    
                    {task.description && (
                      <p className="text-gray-600 text-xs mb-2 line-clamp-2">
                        {task.description}
                      </p>
                    )}
                    
                    <div className="space-y-1">
                      {task.assignedUser && (
                        <div className="flex items-center text-xs text-gray-500">
                          <User className="h-3 w-3 mr-1" />
                          {task.assignedUser.firstName} {task.assignedUser.lastName}
                        </div>
                      )}
                      
                      {task.dueDate && (
                        <div className={`flex items-center text-xs ${
                          isOverdue(task.dueDate) ? 'text-red-500' : 'text-gray-500'
                        }`}>
                          <Calendar className="h-3 w-3 mr-1" />
                          {formatDate(task.dueDate)}
                          {isOverdue(task.dueDate) && ' (Overdue)'}
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
