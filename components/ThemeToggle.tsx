'use client';

import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';
const STORAGE_KEY = 'killedbygoogle-theme';

export default function ThemeToggle() {
    const [theme, setTheme] = useState<Theme | null>(null);

    useEffect(() => {
        const root = document.documentElement;
        const current = root.dataset.theme as Theme | undefined;
        if (current === 'light' || current === 'dark') {
            setTheme(current);
            return;
        }

        setTheme(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    }, []);

    const toggleTheme = () => {
        const next: Theme = theme === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = next;
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch (_) {
            // The theme still applies for this session if storage is unavailable.
        }
        setTheme(next);
    };

    const isDark = theme === 'dark';

    return (
        <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme ? `Switch to ${isDark ? 'light' : 'dark'} mode` : 'Change color theme'}
            aria-pressed={isDark}
            title={theme ? `${isDark ? 'Dark' : 'Light'} mode · switch to ${isDark ? 'light' : 'dark'}` : 'Color theme'}
        >
            {isDark ? (
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20.5 15.3A8.5 8.5 0 0 1 8.7 3.5 8.5 8.5 0 1 0 20.5 15.3Z" /></svg>
            ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>
            )}
            <span>{theme ? (isDark ? 'Dark' : 'Light') : 'Theme'}</span>
        </button>
    );
}
