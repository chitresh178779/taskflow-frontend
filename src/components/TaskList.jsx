import React from 'react';
import TaskCard from './TaskCard';
import { AlertCircle, Inbox } from 'lucide-react';

const TaskList = ({ tasks, loading, error, onMarkComplete, onDelete }) => {
  if (loading) {
    return (
      <div className="task-grid">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="glass-panel task-card skeleton-card loading-pulse">
            <div className="pulse-line header"></div>
            <div className="pulse-line body"></div>
            <div className="pulse-line body-short"></div>
            <div className="pulse-line footer"></div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-panel alert-container error-container animate-fade-in">
        <AlertCircle className="icon-rose" size={40} />
        <h3 className="alert-title">Oops! Something went wrong</h3>
        <p className="alert-desc">{error}</p>
      </div>
    );
  }

  if (!tasks || tasks.length === 0) {
    return (
      <div className="glass-panel alert-container empty-container animate-fade-in">
        <div className="empty-icon-box">
          <Inbox size={32} />
        </div>
        <h3 className="alert-title">No tasks found</h3>
        <p className="alert-desc">
          There are no tasks that match your active filters. Try resetting the filters or create a new task to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="task-grid animate-fade-in">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onMarkComplete={onMarkComplete}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TaskList;
