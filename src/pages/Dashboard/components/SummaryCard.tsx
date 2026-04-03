import React from 'react';
import './SummaryCard.css';

interface SummaryCardProps {
    children: React.ReactNode;
    className?: string;
}

export const SummaryCard: React.FC<SummaryCardProps> = ({ children, className = '' }) => {
    return (
        <div className={`summary-card ${className}`}>
            {children}
        </div>
    );
};