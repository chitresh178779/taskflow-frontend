import React, { useState } from 'react';
import { Calendar, AlertCircle, Trash2, CheckCircle, ShieldAlert } from 'lucide-react';
import { formatDistanceToNow, format, isPast } from 'date-fns';

const TaskCard = ({ task, onMarkComplete, onDelete }) => {
  const [showConfirm, setShowConfirm] = useState(false);
  const isHighPriority = task.priorityScore >= 50;

  // Format Due Date
  const getDueDateLabel = (dateStr) => {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return 'Invalid Date';
    
    const distance = formatDistanceToNow(d, { addSuffix: true });
    const formatted = format(d, 'MMM dd, yyyy');
    
    return {
      distance,
      formatted,
      isOverdue: isPast(d) && task.status === 'pending'
    };
  };

  const dueInfo = getDueDateLabel(task.dueDate);

  const renderStars = (importance) => {
    return (
      <div className="star-rating" title={`Importance: ${importance}/5`}>
        {[...Array(5)].map((_, i) => (
          <span 
            key={i} 
            className={`star ${i < importance ? 'active' : ''}`}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <div 
      className={`glass-panel task-card ${
        isHighPriority && task.status === 'pending' ? 'task-card-high-priority' : ''
      } ${task.status === 'completed' ? 'task-card-completed' : ''}`}
    >
      {/* High Priority Gradient Border Line */}
      {isHighPriority && task.status === 'pending' && (
        <div className="high-priority-indicator" />
      )}

      {/* Header */}
      <div className="task-card-header">
        <div className="task-title-area">
          <div className="task-title-row">
            <h3 className="task-title">
              {task.title}
            </h3>
            <div className="badge-container">
              {isHighPriority && task.status === 'pending' && (
                <span className="badge badge-high-priority">
                  <ShieldAlert size={10} />
                  High Priority
                </span>
              )}
              {dueInfo.isOverdue && (
                <span className="badge badge-overdue">
                  <AlertCircle size={10} />
                  Overdue
                </span>
              )}
            </div>
          </div>
          {renderStars(task.importance)}
        </div>

        {/* Priority Score Display */}
        <div className="task-score-area">
          <span className="task-score-label">Priority Score</span>
          <span className="task-score-value">
            {task.priorityScore.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Description */}
      {task.description && (
        <p className="task-description">
          {task.description}
        </p>
      )}

      {/* Footer Info */}
      <div className="task-card-footer">
        <div className="task-due-info">
          <Calendar size={13} className="icon-blue" />
          <span title={dueInfo.formatted} className={dueInfo.isOverdue ? 'overdue-text' : ''}>
            Due {dueInfo.distance}
          </span>
        </div>

        {/* Status Badge */}
        <span className={`badge-status badge-status-${task.status}`}>
          {task.status}
        </span>
      </div>

      {/* Actions */}
      <div className="task-card-actions">
        {task.status === 'pending' && (
          <button
            onClick={() => onMarkComplete(task._id)}
            className="btn btn-success btn-sm btn-complete"
          >
            <CheckCircle size={13} />
            <span>Complete</span>
          </button>
        )}
        
        {showConfirm ? (
          <div className="confirm-delete-box">
            <span className="confirm-text">Delete?</span>
            <button
              onClick={() => onDelete(task._id)}
              className="btn btn-danger btn-xs"
            >
              Yes
            </button>
            <button
              onClick={() => setShowConfirm(false)}
              className="btn btn-secondary btn-xs"
            >
              No
            </button>
          </div>
        ) : (
          <button
            onClick={() => setShowConfirm(true)}
            className="btn-icon-delete"
            title="Delete Task"
          >
            <Trash2 size={13} />
          </button>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
