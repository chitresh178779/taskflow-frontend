import React from 'react';
import { BarChart3, CheckCircle2, AlertCircle, ShieldAlert, Award } from 'lucide-react';

const StatsCard = ({ stats, loading }) => {
  if (loading) {
    return (
      <div className="stats-grid">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="glass-panel stats-card loading-pulse">
            <div className="pulse-line short"></div>
            <div className="pulse-line"></div>
          </div>
        ))}
      </div>
    );
  }

  if (!stats) return null;

  const cardItems = [
    {
      title: 'Total Tasks',
      value: stats.totalTasks,
      icon: <BarChart3 className="icon-blue" size={20} />,
      type: 'total'
    },
    {
      title: 'Pending',
      value: stats.pendingTasks,
      icon: <AlertCircle className="icon-yellow" size={20} />,
      type: 'pending'
    },
    {
      title: 'Completed',
      value: stats.completedTasks,
      icon: <CheckCircle2 className="icon-emerald" size={20} />,
      type: 'completed'
    },
    {
      title: 'Avg Importance',
      value: `${stats.averageImportance}/5`,
      icon: <Award className="icon-purple" size={20} />,
      type: 'importance'
    },
    {
      title: 'Overdue Tasks',
      value: stats.overdueTasks,
      icon: <ShieldAlert className="icon-rose" size={20} />,
      type: 'overdue'
    }
  ];

  return (
    <div className="stats-grid">
      {cardItems.map((item, idx) => (
        <div key={idx} className={`glass-panel stats-card stats-card-${item.type} animate-fade-in`}>
          <div className="stats-card-header">
            <span className="stats-card-title">{item.title}</span>
            {item.icon}
          </div>
          <div className="stats-card-value">
            {item.value}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCard;
