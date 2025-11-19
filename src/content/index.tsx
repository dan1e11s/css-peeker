import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import styles from '../index.css?inline';
import { Highlighter } from './Highlighter';
import { Overlay } from './Overlay';
import { getComputedStyles } from '../utils/styleExtractor';
import { getEnabled, getTheme, resolveTheme, addToHistory, type HistoryItem } from '../utils/storage';

console.log('CSS Peeker Content Script Loaded');

const HOST_ID = 'css-peeker-host';

const App: React.FC = () => {
    const [hoveredElement, setHoveredElement] = useState<HTMLElement | null>(null);
    const [selectedElement, setSelectedElement] = useState<HTMLElement | null>(null);
    const [computedStyles, setComputedStyles] = useState<ReturnType<typeof getComputedStyles> | null>(null);
    const [enabled, setEnabled] = useState(true);
    const [theme, setTheme] = useState<'light' | 'dark'>('light');

    // Load initial settings
    useEffect(() => {
        const loadSettings = async () => {
            const [enabledValue, themeValue] = await Promise.all([
                getEnabled(),
                getTheme(),
            ]);
            setEnabled(enabledValue);
            setTheme(resolveTheme(themeValue));
        };
        loadSettings();
    }, []);

    // Listen for messages from popup
    useEffect(() => {
        const handleMessage = (message: any) => {
            if (message.type === 'TOGGLE_ENABLED') {
                setEnabled(message.enabled);
                if (!message.enabled) {
                    // Clear state when disabled
                    setSelectedElement(null);
                    setHoveredElement(null);
                    setComputedStyles(null);
                }
            } else if (message.type === 'THEME_CHANGED') {
                setTheme(resolveTheme(message.theme));
            }
        };

        chrome.runtime.onMessage.addListener(handleMessage);
        return () => chrome.runtime.onMessage.removeListener(handleMessage);
    }, []);

    // Update computed styles when element is selected
    useEffect(() => {
        if (selectedElement) {
            const styles = getComputedStyles(selectedElement);
            setComputedStyles(styles);

            // Add to history
            const historyItem: HistoryItem = {
                timestamp: Date.now(),
                tagName: selectedElement.tagName.toLowerCase(),
                className: selectedElement.className || '',
                id: selectedElement.id || '',
                styles: {
                    fontFamily: styles.fontFamily,
                    fontSize: styles.fontSize,
                    fontWeight: styles.fontWeight,
                    color: styles.color,
                    backgroundColor: styles.backgroundColor,
                    width: styles.width,
                    height: styles.height,
                },
            };
            addToHistory(historyItem);
        } else {
            setComputedStyles(null);
        }
    }, [selectedElement]);

    // Event handlers
    useEffect(() => {
        if (!enabled) return; // Don't attach listeners when disabled

        const handleMouseMove = (e: MouseEvent) => {
            if (selectedElement) return; // Stop hovering when something is selected

            const target = e.target as HTMLElement;
            // Ignore our own UI
            if (target.closest(`#${HOST_ID}`)) return;

            setHoveredElement(target);
        };

        const handleClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (target.closest(`#${HOST_ID}`)) return;

            e.preventDefault();
            e.stopPropagation();

            if (selectedElement === target) {
                setSelectedElement(null); // Deselect
                setHoveredElement(target);
            } else {
                setSelectedElement(target);
                setHoveredElement(null);
            }
        };

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setSelectedElement(null);
                setHoveredElement(null);
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('click', handleClick, true); // Capture phase to prevent default actions
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('click', handleClick, true);
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [selectedElement, enabled]);

    if (!enabled) {
        return null; // Don't render anything when disabled
    }

    const activeElement = selectedElement || hoveredElement;

    return (
        <>
            <Highlighter target={activeElement} />
            <Overlay element={selectedElement} styles={computedStyles} theme={theme} />
        </>
    );
};

function init() {
    if (document.getElementById(HOST_ID)) return;

    const host = document.createElement('div');
    host.id = HOST_ID;
    document.body.appendChild(host);

    const shadow = host.attachShadow({ mode: 'closed' });

    // Create a container for React
    const rootContainer = document.createElement('div');
    rootContainer.id = 'css-peeker-root';
    shadow.appendChild(rootContainer);

    // Inject Tailwind styles into Shadow DOM
    const style = document.createElement('style');
    style.textContent = styles;
    shadow.appendChild(style);

    // Add custom isolation styles
    const isolationStyle = document.createElement('style');
    isolationStyle.textContent = `
    :host {
      all: initial;
      z-index: 2147483647;
      position: fixed;
      top: 0;
      left: 0;
      width: 0;
      height: 0;
      pointer-events: none;
    }
    #css-peeker-root {
      pointer-events: auto;
    }
  `;
    shadow.appendChild(isolationStyle);

    const root = createRoot(rootContainer);
    root.render(
        <React.StrictMode>
            <App />
        </React.StrictMode>
    );
}

init();
