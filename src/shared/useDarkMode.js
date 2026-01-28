import { useState, useEffect } from 'react';

// Dark colors that need to be overridden in dark mode
const DARK_COLORS = [
  '#2D2D2D', '#2d2d2d', '#1A4D4D', '#1a4d4d', '#000000', '#000', 
  '#374151', '#1F2937', '#111827', '#0A2A2A', 'rgb(45, 45, 45)', 
  'rgb(26, 77, 77)', 'rgb(0, 0, 0)', 'rgb(55, 65, 81)', 
  'rgb(31, 41, 55)', 'rgb(17, 24, 39)', 'rgb(10, 42, 42)'
];

// Function to check if a color is dark
const isDarkColor = (color) => {
  if (!color) return false;
  const normalizedColor = color.toLowerCase().trim();
  return DARK_COLORS.some(darkColor => normalizedColor.includes(darkColor.toLowerCase()));
};

// Function to override dark inline styles
const fixDarkInlineStyles = () => {
  if (!document.documentElement.classList.contains('dark')) return;
  
  const allElements = document.querySelectorAll('*');
  let fixedCount = 0;
  
  allElements.forEach(el => {
    // Skip entire navbar to preserve PraktikaX gradient
    const closestNav = el.closest('nav');
    if (closestNav) return;
    
    // Skip SVG elements and elements with special classes
    if (el.tagName === 'SVG' || el.tagName === 'svg') return;
    if (el.classList.contains('text-transparent')) return;
    if (el.classList.contains('bg-gradient-to-r')) return;
    
    // Skip PraktikaX gradient elements - CRITICAL FIX
    if (el.classList.contains('from-teal-600') && el.classList.contains('to-orange-500')) return;
    if (el.textContent === 'PraktikaX') return;
    if (el.href === '/' || el.getAttribute('href') === '/') return;
    
    // COMPLETELY SKIP ANY ELEMENT WITH INLINE STYLE COLOR - CRITICAL
    const inlineStyle = el.getAttribute('style') || '';
    if (inlineStyle.includes('color:')) {
      return; // Skip ALL elements with inline color styles
    }
    
    // Also skip if inline style contains the specific colors
    if (inlineStyle.includes('#34D399') || inlineStyle.includes('#6EE7B7')) {
      return; // Skip these specific colors
    }
    
    // Check inline style - more aggressive matching
    const colorPatterns = [
      /color:\s*([^;!]+)/i,
      /color\s*:\s*([^;!]+)/i,
      /["']color["']\s*:\s*([^;!]+)/i
    ];
    
    let colorValue = null;
    for (const pattern of colorPatterns) {
      const match = inlineStyle.match(pattern);
      if (match) {
        colorValue = match[1].trim();
        break;
      }
    }
    
    if (colorValue) {
      // Check if it's a dark color (but not white, teal, or orange)
      const isDark = isDarkColor(colorValue) || 
                    colorValue.includes('rgb(26, 77, 77)') ||
                    colorValue.includes('rgb(26,77,77)') ||
                    colorValue.includes('#1A4D4D') ||
                    colorValue.includes('#1a4d4d');
      
      if (isDark && 
          !colorValue.includes('255') && 
          !colorValue.includes('#FF') && 
          !colorValue.includes('#00B8A9') && 
          !colorValue.includes('#FF8C42') &&
          !colorValue.includes('white') &&
          !colorValue.includes('transparent') &&
          !colorValue.includes('rgb(255')) {
        // Override with light color
        el.style.setProperty('color', '#F1F5F9', 'important');
        fixedCount++;
      }
    }
    
    // Also check computed style for elements that might have dark colors
    try {
      const computedStyle = window.getComputedStyle(el);
      const computedColor = computedStyle.color;
      
      // If computed color is very dark (low brightness), override it
      if (computedColor && computedColor !== 'rgba(0, 0, 0, 0)' && computedColor !== 'transparent') {
        const rgbMatch = computedColor.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
        if (rgbMatch) {
          const r = parseInt(rgbMatch[1]);
          const g = parseInt(rgbMatch[2]);
          const b = parseInt(rgbMatch[3]);
          // Calculate brightness
          const brightness = (r * 299 + g * 587 + b * 114) / 1000;
          
          // If brightness is very low (dark color) and not already white/light
          // rgb(26, 77, 77) has brightness ~62, so threshold should catch it
          const inlineStyle = el.getAttribute('style') || '';
          if (brightness < 120 && 
              !el.classList.contains('text-white') &&
              !el.classList.contains('text-teal') &&
              !el.classList.contains('text-orange') &&
              !el.classList.contains('from-teal-600') &&
              !el.classList.contains('to-orange-500') &&
              !el.classList.contains('bg-gradient-to-r') &&
              el.textContent !== 'PraktikaX' &&
              (el.href !== '/' && el.getAttribute('href') !== '/') &&
              !inlineStyle.includes('color: rgb(255') &&
              !inlineStyle.includes('color: #FF') &&
              !inlineStyle.includes('color: #00B8A9') &&
              !inlineStyle.includes('color: #FF8C42') &&
              !inlineStyle.includes('color: #2D2D2D') &&
              !inlineStyle.includes('color: #2d2d2d') &&
              !inlineStyle.includes('color: rgb(45, 45, 45)') &&
              !inlineStyle.includes('#34D399') &&
              !inlineStyle.includes('#6EE7B7') &&
              // Don't fix if it's already been fixed
              !el.hasAttribute('data-dark-fixed')) {
            el.style.setProperty('color', '#F1F5F9', 'important');
            el.setAttribute('data-dark-fixed', 'true');
            fixedCount++;
          }
        }
      }
    } catch (e) {
      // Ignore errors
    }
  });
  
  if (fixedCount > 0) {
    console.log(`Fixed ${fixedCount} elements with dark text in dark mode`);
  }
};

// Comprehensive dark mode hook with proper initialization
export const useDarkMode = () => {
  const [darkMode, setDarkMode] = useState(() => {
    // Initialize from localStorage on first render
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('darkMode');
        return saved === 'true';
      } catch (error) {
        console.warn('localStorage not available:', error);
        return false;
      }
    }
    return false;
  });

  useEffect(() => {
    // Apply dark mode on mount and when it changes
    applyDarkMode(darkMode);
    
    // Set up MutationObserver to fix dynamically added elements
    if (darkMode && typeof MutationObserver !== 'undefined') {
      const observer = new MutationObserver(() => {
        // Small delay to ensure DOM is updated
        setTimeout(fixDarkInlineStyles, 50);
      });
      
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['style', 'class']
      });
      
      // Also run periodically to catch any missed elements
      const interval = setInterval(() => {
        if (document.documentElement.classList.contains('dark')) {
          fixDarkInlineStyles();
        }
      }, 1000);
      
      return () => {
        observer.disconnect();
        clearInterval(interval);
      };
    }
  }, [darkMode]);

  const applyDarkMode = (isDark) => {
    // Safe check for DOM availability
    if (typeof document === 'undefined' || typeof window === 'undefined') {
      return;
    }
    
    if (isDark) {
      // DARK MODE - Add class to html element
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
      document.body.style.backgroundColor = '#0F172A';
      
      // Set body text color but preserve gradient elements
      const bodyChildren = document.body.children;
      for (let i = 0; i < bodyChildren.length; i++) {
        const child = bodyChildren[i];
        if (!child.classList.contains('from-teal-600') && 
            !child.classList.contains('to-orange-500') &&
            !child.classList.contains('bg-gradient-to-r') &&
            child.textContent !== 'PraktikaX') {
          child.style.color = '#F1F5F9';
        }
      }
      
      // Fix all inline styles with dark colors - multiple passes with longer delays
      setTimeout(() => fixDarkInlineStyles(), 50);
      setTimeout(() => fixDarkInlineStyles(), 200);
      setTimeout(() => fixDarkInlineStyles(), 500);
      setTimeout(() => fixDarkInlineStyles(), 1000);
      setTimeout(() => fixDarkInlineStyles(), 2000);
      
      // Also run when page is fully loaded
      if (document.readyState === 'complete') {
        setTimeout(() => fixDarkInlineStyles(), 100);
      } else {
        window.addEventListener('load', () => {
          setTimeout(() => fixDarkInlineStyles(), 100);
        });
      }
    } else {
      // LIGHT MODE - Remove class from html element
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
      document.body.style.backgroundColor = '#FFFFFF';
      document.body.style.color = '#000000';
    }
  };

  const toggleDarkMode = () => {
    setDarkMode(prev => {
      const newMode = !prev;
      // Save to localStorage
      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem('darkMode', newMode.toString());
        } catch (error) {
          console.warn('localStorage not available:', error);
        }
      }
      return newMode;
    });
  };

  return { darkMode, toggleDarkMode };
};
