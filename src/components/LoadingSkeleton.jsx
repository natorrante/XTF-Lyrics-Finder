import React from 'react';
import './LoadingSkeleton.css';

const LoadingSkeleton = () => {
    return (
        <div className="skeleton-list">
            {[1, 2, 3].map((i) => (
                <div key={i} className="glass-card skeleton-card">
                    <div className="skeleton-header">
                        <div className="skeleton-title"></div>
                        <div className="skeleton-badge"></div>
                    </div>
                    <div className="skeleton-meta">
                        <div className="skeleton-item"></div>
                        <div className="skeleton-item"></div>
                        <div className="skeleton-item"></div>
                        <div className="skeleton-item"></div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default LoadingSkeleton;
