import React from 'react';
import { Trash2, CheckCircle, Circle, Clock } from 'lucide-react';

const TaskList = ({ tasks, onTaskUpdate, onTaskDelete }) => {
  const handleToggleStatus = async (task) => {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    try {
      const response = await fetch(`/api/tasks/${task._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) throw new Error('Failed to update task');

      const updatedTask = await response.json();
      onTaskUpdate(updatedTask);
    } catch (error) {
      console.error('Error updating task:', error);
      alert('Failed to update task status.');
    }
  };

  const handleDelete = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Failed to delete task');

      onTaskDelete(taskId);
    } catch (error) {
      console.error('Error deleting task:', error);
      alert('Failed to delete task.');
    }
  };

  const formatDate = (dateString) => {
    const options = { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (tasks.length === 0) {
    return (
      <div className="card empty-state">
        <CheckCircle size={48} />
        <h2>All caught up!</h2>
        <p>No tasks found. Add a new one above.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div key={task._id} className={`card task-item ${task.status === 'completed' ? 'completed' : ''}`}>
          <div className="task-content">
            <h3 className="task-title">
              {task.status === 'completed' ? (
                <CheckCircle size={20} className="text-success" />
              ) : (
                <Circle size={20} className="text-primary" />
              )}
              {task.title}
            </h3>
            {task.description && <p className="task-desc">{task.description}</p>}
            <div className="task-meta">
              <span className="badge badge-pending" style={{ display: task.status === 'pending' ? 'inline-block' : 'none', marginRight: '8px' }}>Pending</span>
              <span className="badge badge-completed" style={{ display: task.status === 'completed' ? 'inline-block' : 'none', marginRight: '8px' }}>Completed</span>
              <span><Clock size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: '-1px' }} /> {formatDate(task.createdAt)}</span>
            </div>
          </div>
          <div className="task-actions">
            <button 
              className={`btn-icon ${task.status === 'completed' ? 'btn-success' : ''}`}
              onClick={() => handleToggleStatus(task)}
              title={task.status === 'completed' ? 'Mark as pending' : 'Mark as completed'}
            >
              <CheckCircle size={20} />
            </button>
            <button 
              className="btn-icon btn-danger"
              onClick={() => handleDelete(task._id)}
              title="Delete task"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
