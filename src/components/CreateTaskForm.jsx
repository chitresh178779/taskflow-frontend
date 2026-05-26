import React, { useState, useEffect } from 'react';
import { Plus, X, AlertCircle } from 'lucide-react';

const CreateTaskForm = ({ isOpen, onClose, onSuccess }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [importance, setImportance] = useState(3);
  const [dueDate, setDueDate] = useState('');
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [minDate, setMinDate] = useState('');

  // Set minDate to tomorrow to only allow future dates in datepicker
  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    setMinDate(tomorrow.toISOString().split('T')[0]);
  }, []);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!title || title.trim().length < 3) {
      newErrors.title = 'Title must be at least 3 characters long';
    } else if (title.length > 100) {
      newErrors.title = 'Title cannot exceed 100 characters';
    }

    if (description.length > 500) {
      newErrors.description = 'Description cannot exceed 500 characters';
    }

    if (!importance || importance < 1 || importance > 5 || !Number.isInteger(Number(importance))) {
      newErrors.importance = 'Importance must be an integer between 1 and 5';
    }

    if (!dueDate) {
      newErrors.dueDate = 'Due Date is required';
    } else {
      const selectedDate = new Date(dueDate);
      const now = new Date();
      if (selectedDate <= now) {
        newErrors.dueDate = 'Due Date must be a future date';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await onSuccess({
        title,
        description,
        importance: Number(importance),
        dueDate: new Date(dueDate).toISOString(),
      });
      // Reset form
      setTitle('');
      setDescription('');
      setImportance(3);
      setDueDate('');
      setErrors({});
      onClose();
    } catch (error) {
      console.error(error);
      const backendError = error.response?.data?.error || 'Failed to create task. Please try again.';
      setErrors({ server: backendError });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="glass-panel modal-content animate-fade-in">
        
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-header-title">
            <div className="modal-icon-box">
              <Plus size={16} />
            </div>
            <h2 className="modal-title">Create New Task</h2>
          </div>
          <button 
            onClick={onClose} 
            className="btn-close"
          >
            <X size={16} />
          </button>
        </div>

        {/* Modal Body / Form */}
        <form onSubmit={handleSubmit} className="modal-form">
          {errors.server && (
            <div className="alert alert-error">
              <AlertCircle size={15} />
              <span>{errors.server}</span>
            </div>
          )}

          {/* Title */}
          <div className="form-group">
            <label className="form-label">
              Title <span className="required-star">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="E.g., Complete project documentation"
              className={`form-input ${errors.title ? 'input-error' : ''}`}
            />
            {errors.title && <span className="field-error">{errors.title}</span>}
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add details about the task..."
              rows={3}
              className={`form-textarea ${errors.description ? 'input-error' : ''}`}
            />
            {errors.description && <span className="field-error">{errors.description}</span>}
          </div>

          <div className="form-row">
            {/* Importance */}
            <div className="form-group">
              <label className="form-label">
                Importance (1-5) <span className="required-star">*</span>
              </label>
              <select
                value={importance}
                onChange={(e) => setImportance(Number(e.target.value))}
                className="form-select"
              >
                <option value="1">1 - Low</option>
                <option value="2">2 - Medium-Low</option>
                <option value="3">3 - Medium</option>
                <option value="4">4 - High</option>
                <option value="5">5 - Critical</option>
              </select>
              {errors.importance && <span className="field-error">{errors.importance}</span>}
            </div>

            {/* Due Date */}
            <div className="form-group">
              <label className="form-label">
                Due Date <span className="required-star">*</span>
              </label>
              <input
                type="date"
                value={dueDate}
                min={minDate}
                onChange={(e) => setDueDate(e.target.value)}
                className={`form-input ${errors.dueDate ? 'input-error' : ''}`}
              />
              {errors.dueDate && <span className="field-error">{errors.dueDate}</span>}
            </div>
          </div>

          {/* Modal Footer / Actions */}
          <div className="modal-footer">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary"
            >
              {isSubmitting ? 'Creating...' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTaskForm;
