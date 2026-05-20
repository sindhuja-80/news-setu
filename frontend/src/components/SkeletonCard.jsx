import React from 'react';
import '../styles/SkeletonCard.css';

const SkeletonCard = () => {
  return (
    <div className="skeleton-card">
      <div className="skeleton-image" />
      <div className="skeleton-content">
        <div className="skeleton-meta">
          <div className="skeleton-pill short" />
          <div className="skeleton-pill short" />
        </div>
        <div className="skeleton-title" />
        <div className="skeleton-desc" />
        <div className="skeleton-desc small" />
        <div className="skeleton-badges">
          <div className="skeleton-pill" />
          <div className="skeleton-pill" />
        </div>
        <div className="skeleton-actions">
          <div className="skeleton-btn" />
          <div className="skeleton-btn" />
          <div className="skeleton-btn small" />
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
