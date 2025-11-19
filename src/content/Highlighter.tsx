import React from 'react';

interface HighlighterProps {
    target: HTMLElement | null;
}

export const Highlighter: React.FC<HighlighterProps> = ({ target }) => {
    if (!target) return null;

    const rect = target.getBoundingClientRect();

    const style: React.CSSProperties = {
        position: 'fixed',
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
        pointerEvents: 'none',
        zIndex: 2147483646, // Just below the overlay UI
        border: '2px solid #3b82f6', // Blue-500
        backgroundColor: 'rgba(59, 130, 246, 0.1)', // Blue-500 with low opacity
        boxSizing: 'border-box',
        transition: 'all 0.1s ease-out',
    };

    return <div style={style} />;
};
