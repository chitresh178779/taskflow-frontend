import React from 'react';
import { SlidersHorizontal, RefreshCw } from 'lucide-react';

const Filters = ({ status, setStatus, minImportance, setMinImportance, onReset, isRefreshing }) => {
  return (
    <div className="glass-panel filter-panel">
      <div className="filter-header">
        <SlidersHorizontal className="icon-blue" size={18} />
        <h2 className="filter-title">Filters & Controls</h2>
      </div>

      <div className="filter-controls">
        {/* Status Toggle Buttons */}
        <div className="status-toggle-group">
          {['all', 'pending', 'completed'].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatus(s)}
              className={`toggle-btn ${status === s ? 'active' : ''}`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Min Importance slider/input */}
        <div className="importance-filter-box">
          <span className="filter-label">Min Importance:</span>
          <input
            type="range"
            min="1"
            max="5"
            value={minImportance}
            onChange={(e) => setMinImportance(parseInt(e.target.value, 10))}
            className="importance-range-slider"
          />
          <span className="importance-display-value">{minImportance}</span>
        </div>

        {/* Reset / Refresh Button */}
        <button
          onClick={onReset}
          disabled={isRefreshing}
          className="btn btn-secondary btn-reset"
        >
          <RefreshCw size={14} className={isRefreshing ? 'icon-spin' : ''} />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
};

export default Filters;
