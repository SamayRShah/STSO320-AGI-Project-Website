import React, { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("neutral"); // default mode

  // themes: neutral, utopia, dystopia, corporate

  // Apply CSS variables or tailwind class to <body>
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("theme-utopia", "theme-dystopia", "theme-corporate", "theme-neutral");
    root.classList.add(`theme-${theme}`);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => useContext(ThemeContext);
