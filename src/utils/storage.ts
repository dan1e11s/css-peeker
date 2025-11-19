// Storage utilities for Chrome extension
export interface StorageData {
    enabled: boolean;
    theme: 'light' | 'dark' | 'auto';
    history: HistoryItem[];
}

export interface HistoryItem {
    timestamp: number;
    tagName: string;
    className: string;
    id: string;
    styles: {
        fontFamily: string;
        fontSize: string;
        fontWeight: string;
        color: string;
        backgroundColor: string;
        width: string;
        height: string;
    };
}

const DEFAULTS: StorageData = {
    enabled: true,
    theme: 'auto',
    history: [],
};

// Get enabled state
export const getEnabled = async (): Promise<boolean> => {
    const result = await chrome.storage.local.get('enabled');
    return result.enabled ?? DEFAULTS.enabled;
};

// Set enabled state
export const setEnabled = async (enabled: boolean): Promise<void> => {
    await chrome.storage.local.set({ enabled });
};

// Get theme
export const getTheme = async (): Promise<'light' | 'dark' | 'auto'> => {
    const result = await chrome.storage.local.get('theme');
    return result.theme ?? DEFAULTS.theme;
};

// Set theme
export const setTheme = async (theme: 'light' | 'dark' | 'auto'): Promise<void> => {
    await chrome.storage.local.set({ theme });
};

// Get history
export const getHistory = async (): Promise<HistoryItem[]> => {
    const result = await chrome.storage.local.get('history');
    return result.history ?? DEFAULTS.history;
};

// Add item to history (keep last 10)
export const addToHistory = async (item: HistoryItem): Promise<void> => {
    const history = await getHistory();
    const newHistory = [item, ...history].slice(0, 10);
    await chrome.storage.local.set({ history: newHistory });
};

// Clear history
export const clearHistory = async (): Promise<void> => {
    await chrome.storage.local.set({ history: [] });
};

// Resolve theme (convert 'auto' to actual theme based on system preference)
export const resolveTheme = (theme: 'light' | 'dark' | 'auto'): 'light' | 'dark' => {
    if (theme === 'auto') {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return theme;
};
