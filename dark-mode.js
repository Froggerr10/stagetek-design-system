/**
 * STAGETEK Design System - Dark Mode Utility
 * Version: 2.0.0
 *
 * Simple dark mode toggle with localStorage persistence
 * Works with any HTML element that has id="dark-mode-toggle"
 */

(function() {
  'use strict';

  // Configuration
  const CONFIG = {
    themeAttribute: 'data-theme',
    storageKey: 'stagetek-theme',
    toggleButtonId: 'dark-mode-toggle',
    lightTheme: 'light',
    darkTheme: 'dark',
    transitionDuration: 300 // milliseconds
  };

  /**
   * Get the current theme from localStorage or system preference
   * @returns {string} 'light' or 'dark'
   */
  function getInitialTheme() {
    // Check localStorage first
    const savedTheme = localStorage.getItem(CONFIG.storageKey);
    if (savedTheme === CONFIG.lightTheme || savedTheme === CONFIG.darkTheme) {
      return savedTheme;
    }

    // Check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return CONFIG.darkTheme;
    }

    // Default to light theme
    return CONFIG.lightTheme;
  }

  /**
   * Apply theme to the document
   * @param {string} theme - 'light' or 'dark'
   */
  function applyTheme(theme) {
    document.documentElement.setAttribute(CONFIG.themeAttribute, theme);
    localStorage.setItem(CONFIG.storageKey, theme);

    // Dispatch custom event for other scripts to listen to
    const event = new CustomEvent('themechange', { detail: { theme } });
    window.dispatchEvent(event);
  }

  /**
   * Toggle between light and dark themes
   */
  function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute(CONFIG.themeAttribute);
    const newTheme = currentTheme === CONFIG.darkTheme
      ? CONFIG.lightTheme
      : CONFIG.darkTheme;

    applyTheme(newTheme);
  }

  /**
   * Initialize dark mode functionality
   */
  function init() {
    // Apply initial theme
    const initialTheme = getInitialTheme();
    applyTheme(initialTheme);

    // Add smooth transition to body
    document.body.style.transition = `background-color ${CONFIG.transitionDuration}ms ease, color ${CONFIG.transitionDuration}ms ease`;

    // Find and attach toggle button
    const toggleButton = document.getElementById(CONFIG.toggleButtonId);
    if (toggleButton) {
      toggleButton.addEventListener('click', toggleTheme);

      // Add keyboard accessibility
      toggleButton.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleTheme();
        }
      });
    }

    // Listen for system theme changes
    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
        // Only apply if user hasn't manually set a preference
        if (!localStorage.getItem(CONFIG.storageKey)) {
          applyTheme(e.matches ? CONFIG.darkTheme : CONFIG.lightTheme);
        }
      });
    }
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Expose public API
  window.STAGETEKDarkMode = {
    toggle: toggleTheme,
    setTheme: applyTheme,
    getTheme: function() {
      return document.documentElement.getAttribute(CONFIG.themeAttribute);
    },
    reset: function() {
      localStorage.removeItem(CONFIG.storageKey);
      applyTheme(getInitialTheme());
    }
  };

})();

/**
 * Usage Examples:
 *
 * 1. Automatic setup (default):
 *    <script src="dark-mode.js"></script>
 *
 * 2. Manual control via API:
 *    STAGETEKDarkMode.setTheme('dark');
 *    STAGETEKDarkMode.toggle();
 *    const currentTheme = STAGETEKDarkMode.getTheme();
 *
 * 3. Listen for theme changes:
 *    window.addEventListener('themechange', function(e) {
 *      console.log('Theme changed to:', e.detail.theme);
 *    });
 *
 * 4. HTML Button:
 *    <button id="dark-mode-toggle">Toggle Dark Mode</button>
 */