'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { ThemeMode, FontSize, VideoItem } from '@/types/news';

interface NewsContextType {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  fontScale: FontSize;
  setFontScale: (size: FontSize) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  activeVideo: VideoItem | null;
  setActiveVideo: (video: VideoItem | null) => void;
}

const NewsContext = createContext<NewsContextType | undefined>(undefined);

export function NewsProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>('light');
  const [fontScale, setFontScaleState] = useState<FontSize>('lg');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem('aura_theme');
    const savedFont = localStorage.getItem('aura_font');
    const theme = savedTheme === 'dark' || savedTheme === 'sand' ? savedTheme : 'light';
    const font = savedFont === 'sm' || savedFont === 'md' ? savedFont : 'lg';
    setThemeState(theme);
    setFontScaleState(font);
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.fontSize = { sm: '14.5px', md: '15.5px', lg: '17px' }[font];

  }, []);

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
    localStorage.setItem('aura_theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const setFontScale = (newScale: FontSize) => {
    setFontScaleState(newScale);
    localStorage.setItem('aura_font', newScale);
    if (newScale === 'sm') document.documentElement.style.fontSize = '14.5px';
    if (newScale === 'md') document.documentElement.style.fontSize = '15.5px';
    if (newScale === 'lg') document.documentElement.style.fontSize = '17px';
  };

  return (
    <NewsContext.Provider
      value={{
        theme,
        setTheme,
        fontScale,
        setFontScale,
        isSearchOpen,
        setIsSearchOpen,
        activeVideo,
        setActiveVideo
      }}
    >
      {children}
    </NewsContext.Provider>
  );
}

export function useNews() {
  const context = useContext(NewsContext);
  if (!context) {
    throw new Error('useNews must be used within a NewsProvider');
  }
  return context;
}
