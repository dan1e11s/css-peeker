import React from 'react';
import { type HistoryItem } from '../utils/storage';

interface HistoryProps {
    history: HistoryItem[];
    onSelectItem: (item: HistoryItem) => void;
    onClearHistory: () => void;
    theme: 'light' | 'dark';
}

export const History: React.FC<HistoryProps> = ({ history, onSelectItem, onClearHistory, theme }) => {
    const isDark = theme === 'dark';
    const labelClass = isDark ? 'text-gray-400' : 'text-gray-500';
    const itemBgClass = isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-50 hover:bg-gray-100';
    const borderClass = isDark ? 'border-gray-700' : 'border-gray-200';

    if (history.length === 0) {
        return (
            <div className="text-center py-8">
                <p className={`text-sm ${labelClass}`}>No history yet</p>
                <p className={`text-xs mt-1 ${labelClass}`}>Select elements to build your history</p>
            </div>
        );
    }

    const formatTime = (timestamp: number) => {
        const now = Date.now();
        const diff = now - timestamp;
        const seconds = Math.floor(diff / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);

        if (hours > 0) return `${hours}h ago`;
        if (minutes > 0) return `${minutes}m ago`;
        return `${seconds}s ago`;
    };

    return (
        <div className="space-y-2">
            {/* Header with clear button */}
            <div className="flex justify-between items-center mb-2">
                <h3 className={`text-xs font-semibold uppercase ${labelClass}`}>
                    History ({history.length})
                </h3>
                <button
                    onClick={onClearHistory}
                    className={`text-xs px-2 py-1 rounded transition-colors ${isDark
                            ? 'text-red-400 hover:bg-red-900/20'
                            : 'text-red-600 hover:bg-red-50'
                        }`}
                >
                    Clear
                </button>
            </div>

            {/* History items */}
            <div className="space-y-2 max-h-96 overflow-y-auto">
                {history.map((item, index) => (
                    <button
                        key={`${item.timestamp}-${index}`}
                        onClick={() => onSelectItem(item)}
                        className={`w-full text-left p-2 rounded border transition-all ${itemBgClass} ${borderClass}`}
                    >
                        <div className="flex justify-between items-start mb-1">
                            <span className="text-xs font-mono font-semibold">
                                {item.tagName}
                                {item.className && `.${item.className.split(' ')[0]}`}
                                {item.id && `#${item.id}`}
                            </span>
                            <span className={`text-xs ${labelClass}`}>
                                {formatTime(item.timestamp)}
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-1 text-xs">
                            <div>
                                <span className={labelClass}>Font: </span>
                                <span>{item.styles.fontSize}</span>
                            </div>
                            <div>
                                <span className={labelClass}>Color: </span>
                                <div className="inline-flex items-center gap-1">
                                    <div
                                        className="w-3 h-3 rounded-full border border-gray-300"
                                        style={{ backgroundColor: item.styles.color }}
                                    />
                                    <span className="text-xs">{item.styles.color}</span>
                                </div>
                            </div>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};
