import React, { useState, useEffect } from 'react';
import { getComputedStyles, getElementPalette } from '../utils/styleExtractor';
import { cssToTailwind } from '../utils/tailwindConverter';
import { getHistory, clearHistory, type HistoryItem } from '../utils/storage';
import { History } from './History';

interface OverlayProps {
    element: HTMLElement | null;
    styles: ReturnType<typeof getComputedStyles> | null;
    theme: 'light' | 'dark';
}

export const Overlay: React.FC<OverlayProps> = ({ element, styles, theme }) => {
    const [toast, setToast] = useState<string | null>(null);
    const [position, setPosition] = useState({ top: 0, left: 0 });
    const [palette, setPalette] = useState<string[]>([]);
    const [activeTab, setActiveTab] = useState<'current' | 'history'>('current');
    const [history, setHistory] = useState<HistoryItem[]>([]);

    useEffect(() => {
        if (!element) return;

        const rect = element.getBoundingClientRect();
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        const overlayWidth = 280;
        const overlayHeight = 600;

        let top = rect.top;
        let left = rect.right + 10;

        if (left + overlayWidth > viewportWidth) {
            left = rect.left - overlayWidth - 10;
            if (left < 0) {
                left = viewportWidth - overlayWidth - 20;
            }
        }

        if (top + overlayHeight > viewportHeight) {
            top = Math.max(10, viewportHeight - overlayHeight - 20);
        }

        top = Math.max(10, top);

        setPosition({ top, left });
        setPalette(getElementPalette(element));
        setActiveTab('current');
    }, [element]);

    useEffect(() => {
        const loadHistory = async () => {
            const historyData = await getHistory();
            setHistory(historyData);
        };
        loadHistory();

        const interval = setInterval(loadHistory, 2000);
        return () => clearInterval(interval);
    }, []);

    if (!element || !styles) return null;

    const showToast = (message: string) => {
        setToast(message);
        setTimeout(() => setToast(null), 2000);
    };

    const handleCopyCSS = () => {
        if (!styles) return;
        const cssText = `
font-family: ${styles.fontFamily};
font-size: ${styles.fontSize};
font-weight: ${styles.fontWeight};
color: ${styles.color};
width: ${styles.width};
height: ${styles.height};
    `.trim();
        navigator.clipboard.writeText(cssText);
        showToast('CSS Copied!');
    };

    const handleCopyText = () => {
        if (!element) return;
        navigator.clipboard.writeText(element.textContent || '');
        showToast('Text Copied!');
    };

    const handleCopyTailwind = () => {
        if (!styles) return;
        const tw = cssToTailwind(styles);
        navigator.clipboard.writeText(tw);
        showToast('Tailwind Copied!');
    };

    const handleCopyFigma = () => {
        if (!styles) return;
        const figmaStyles = {
            fontFamily: styles.fontFamily,
            fontSize: styles.fontSize,
            fontWeight: styles.fontWeight,
            lineHeight: styles.lineHeight,
            color: styles.color,
            textAlign: styles.textAlign,
            width: styles.width,
            height: styles.height,
            background: styles.backgroundColor,
            borderRadius: styles.borderRadius,
            boxShadow: styles.boxShadow,
        };
        navigator.clipboard.writeText(JSON.stringify(figmaStyles, null, 2));
        showToast('Figma JSON Copied!');
    };

    const handleClearHistory = async () => {
        await clearHistory();
        setHistory([]);
        showToast('History Cleared!');
    };

    const handleSelectHistoryItem = (item: HistoryItem) => {
        showToast(`Viewing ${item.tagName}`);
    };

    // Theme classes
    const isDark = theme === 'dark';
    const bgClass = isDark ? 'bg-gray-900' : 'bg-white';
    const textClass = isDark ? 'text-gray-100' : 'text-gray-800';
    const borderClass = isDark ? 'border-gray-700' : 'border-gray-200';
    const headingClass = isDark ? 'text-gray-100' : 'text-gray-900';
    const labelClass = isDark ? 'text-gray-400' : 'text-gray-500';
    const toastBgClass = isDark ? 'bg-gray-700' : 'bg-gray-800';
    const tabActiveClass = isDark ? 'bg-gray-700 text-white' : 'bg-gray-200 text-gray-900';
    const tabInactiveClass = isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900';

    return (
        <div className="fixed z-[2147483647]" style={{ top: position.top, left: position.left }}>
            <div className={`p-4 shadow-xl rounded-lg border w-64 pointer-events-auto font-sans relative transition-all duration-200 ease-out ${bgClass} ${textClass} ${borderClass}`}>

                {/* Toast Notification */}
                {toast && (
                    <div className={`absolute -top-10 left-1/2 transform -translate-x-1/2 text-white text-xs py-1 px-3 rounded shadow-lg animate-fade-in-up whitespace-nowrap ${toastBgClass}`}>
                        {toast}
                    </div>
                )}

                <h2 className={`text-sm font-bold border-b pb-2 mb-2 flex justify-between items-center ${headingClass} ${borderClass}`}>
                    <span>{element.tagName.toLowerCase()}</span>
                    <span className={`text-xs font-normal truncate max-w-[100px] ${labelClass}`}>
                        {element.className.split(' ').join('.')}
                    </span>
                </h2>

                {/* Tabs */}
                <div className={`flex gap-2 mb-3 border-b ${borderClass}`}>
                    <button
                        onClick={() => setActiveTab('current')}
                        className={`px-3 py-1.5 text-xs font-medium transition-colors ${activeTab === 'current' ? tabActiveClass : tabInactiveClass
                            }`}
                    >
                        Current
                    </button>
                    <button
                        onClick={() => setActiveTab('history')}
                        className={`px-3 py-1.5 text-xs font-medium transition-colors ${activeTab === 'history' ? tabActiveClass : tabInactiveClass
                            }`}
                    >
                        History ({history.length})
                    </button>
                </div>

                {activeTab === 'current' ? (
                    <div className="space-y-3">
                        {/* Typography */}
                        <div>
                            <h3 className={`text-xs font-semibold uppercase mb-1 ${labelClass}`}>Typography</h3>
                            <div className="grid grid-cols-2 gap-2 text-xs">
                                <div>
                                    <span className={`block ${labelClass}`}>Font</span>
                                    <span className="truncate block" title={styles.fontFamily}>{styles.fontFamily}</span>
                                </div>
                                <div>
                                    <span className={`block ${labelClass}`}>Size</span>
                                    <span>{styles.fontSize}</span>
                                </div>
                                <div>
                                    <span className={`block ${labelClass}`}>Color</span>
                                    <div className="flex items-center gap-1">
                                        <div className="w-3 h-3 rounded-full border border-gray-300"
                                            style={{ backgroundColor: styles.color }}></div>
                                        <span>{styles.color}</span>
                                    </div>
                                </div>
                                <div>
                                    <span className={`block ${labelClass}`}>Weight</span>
                                    <span>{styles.fontWeight}</span>
                                </div>
                            </div>
                        </div>

                        {/* Layout */}
                        <div>
                            <h3 className={`text-xs font-semibold uppercase mb-1 ${labelClass}`}>Layout</h3>
                            <div className="grid grid-cols-2 gap-2 text-xs">
                                <div>
                                    <span className={`block ${labelClass}`}>Size</span>
                                    <span>{Math.round(parseFloat(styles.width))} x {Math.round(parseFloat(styles.height))} px</span>
                                </div>
                                <div>
                                    <span className={`block ${labelClass}`}>Display</span>
                                    <span>{styles.display}</span>
                                </div>
                            </div>
                        </div>

                        {/* Palette */}
                        {palette.length > 0 && (
                            <div>
                                <h3 className={`text-xs font-semibold uppercase mb-1 ${labelClass}`}>Palette</h3>
                                <div className="flex flex-wrap gap-2">
                                    {palette.map((color, index) => (
                                        <button
                                            key={index}
                                            className="w-6 h-6 rounded-full border border-gray-300 hover:scale-110 transition-transform"
                                            style={{ backgroundColor: color }}
                                            title={color}
                                            onClick={() => {
                                                navigator.clipboard.writeText(color);
                                                showToast(`Copied ${color}`);
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Actions */}
                        <div className={`pt-2 border-t flex flex-col gap-2 ${borderClass}`}>
                            <div className="flex gap-2">
                                <button
                                    onClick={handleCopyCSS}
                                    className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-600 text-xs font-medium py-1.5 px-2 rounded transition-colors active:scale-95"
                                >
                                    Copy CSS
                                </button>
                                <button
                                    onClick={handleCopyText}
                                    className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-600 text-xs font-medium py-1.5 px-2 rounded transition-colors active:scale-95"
                                >
                                    Copy Text
                                </button>
                            </div>
                            <button
                                onClick={handleCopyTailwind}
                                className="w-full bg-teal-50 hover:bg-teal-100 text-teal-600 text-xs font-medium py-1.5 px-2 rounded transition-colors active:scale-95"
                            >
                                Copy Tailwind
                            </button>
                            <button
                                onClick={handleCopyFigma}
                                className="w-full bg-purple-50 hover:bg-purple-100 text-purple-600 text-xs font-medium py-1.5 px-2 rounded transition-colors active:scale-95"
                            >
                                Copy for Figma
                            </button>
                        </div>
                    </div>
                ) : (
                    <History
                        history={history}
                        onSelectItem={handleSelectHistoryItem}
                        onClearHistory={handleClearHistory}
                        theme={theme}
                    />
                )}
            </div>
        </div>
    );
};
