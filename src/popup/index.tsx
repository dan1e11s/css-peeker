import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { getEnabled, setEnabled, getTheme, setTheme } from '../utils/storage';
import '../index.css';

const Popup: React.FC = () => {
    const [enabled, setEnabledState] = useState(true);
    const [theme, setThemeState] = useState<'light' | 'dark' | 'auto'>('auto');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Load settings on mount
        const loadSettings = async () => {
            const [enabledValue, themeValue] = await Promise.all([
                getEnabled(),
                getTheme(),
            ]);
            setEnabledState(enabledValue);
            setThemeState(themeValue);
            setLoading(false);
        };
        loadSettings();
    }, []);

    const handleToggleEnabled = async () => {
        const newEnabled = !enabled;
        setEnabledState(newEnabled);
        await setEnabled(newEnabled);

        // Notify content script
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if (tab.id) {
            chrome.tabs.sendMessage(tab.id, { type: 'TOGGLE_ENABLED', enabled: newEnabled });
        }
    };

    const handleThemeChange = async (newTheme: 'light' | 'dark' | 'auto') => {
        setThemeState(newTheme);
        await setTheme(newTheme);

        // Notify content script
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if (tab.id) {
            chrome.tabs.sendMessage(tab.id, { type: 'THEME_CHANGED', theme: newTheme });
        }
    };

    if (loading) {
        return (
            <div className="w-80 p-6 bg-white">
                <div className="flex items-center justify-center">
                    <div className="text-gray-500">Loading...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="w-80 p-6 bg-white">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-xl font-bold text-gray-900 mb-1">CSS Peeker</h1>
                <p className="text-sm text-gray-500">Inspect and copy element styles</p>
            </div>

            {/* Enable/Disable Toggle */}
            <div className="mb-6 pb-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-sm font-semibold text-gray-900">Extension</h2>
                        <p className="text-xs text-gray-500 mt-0.5">
                            {enabled ? 'Active' : 'Disabled'}
                        </p>
                    </div>
                    <button
                        onClick={handleToggleEnabled}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${enabled ? 'bg-blue-600' : 'bg-gray-300'
                            }`}
                    >
                        <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${enabled ? 'translate-x-6' : 'translate-x-1'
                                }`}
                        />
                    </button>
                </div>
            </div>

            {/* Theme Selector */}
            <div className="mb-6">
                <h2 className="text-sm font-semibold text-gray-900 mb-3">Theme</h2>
                <div className="grid grid-cols-3 gap-2">
                    {(['light', 'dark', 'auto'] as const).map((themeOption) => (
                        <button
                            key={themeOption}
                            onClick={() => handleThemeChange(themeOption)}
                            className={`px-3 py-2 text-xs font-medium rounded-lg transition-colors ${theme === themeOption
                                    ? 'bg-blue-100 text-blue-700 border-2 border-blue-500'
                                    : 'bg-gray-100 text-gray-700 border-2 border-transparent hover:bg-gray-200'
                                }`}
                        >
                            {themeOption === 'light' && '☀️ Light'}
                            {themeOption === 'dark' && '🌙 Dark'}
                            {themeOption === 'auto' && '⚙️ Auto'}
                        </button>
                    ))}
                </div>
                <p className="text-xs text-gray-500 mt-2">
                    {theme === 'auto' && 'Follows system preference'}
                    {theme === 'light' && 'Always use light theme'}
                    {theme === 'dark' && 'Always use dark theme'}
                </p>
            </div>

            {/* Footer */}
            <div className="pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-400 text-center">
                    Click on any element to inspect its styles
                </p>
            </div>
        </div>
    );
};

const container = document.getElementById('root');
if (container) {
    const root = createRoot(container);
    root.render(<Popup />);
}
