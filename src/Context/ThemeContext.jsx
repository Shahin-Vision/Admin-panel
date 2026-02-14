import { createContext, useContext, useState, useEffect, useRef } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
    const [isDark, setIsDark] = useState(() => {
        const saved = localStorage.getItem("crm-dark-mode");
        return saved ? JSON.parse(saved) : false;
    });
    const [isTransitioning, setIsTransitioning] = useState(false);
    const overlayRef = useRef(null);

    useEffect(() => {
        localStorage.setItem("crm-dark-mode", JSON.stringify(isDark));

        if (isDark) {
            document.documentElement.classList.add("dark-mode");
            document.body.classList.add("dark-mode");
        } else {
            document.documentElement.classList.remove("dark-mode");
            document.body.classList.remove("dark-mode");
        }
    }, [isDark]);

    // Create overlay element on mount
    useEffect(() => {
        const overlay = document.createElement("div");
        overlay.className = "theme-transition-overlay";
        document.body.appendChild(overlay);
        overlayRef.current = overlay;

        return () => {
            if (overlayRef.current) {
                document.body.removeChild(overlayRef.current);
            }
        };
    }, []);

    const toggleTheme = (event) => {
        // Get click position for ripple effect
        if (event && overlayRef.current) {
            const rect = event.currentTarget.getBoundingClientRect();
            const x = ((rect.left + rect.width / 2) / window.innerWidth) * 100;
            const y = ((rect.top + rect.height / 2) / window.innerHeight) * 100;

            overlayRef.current.style.setProperty("--x", `${x}%`);
            overlayRef.current.style.setProperty("--y", `${y}%`);
            overlayRef.current.classList.add("active");

            setTimeout(() => {
                overlayRef.current?.classList.remove("active");
            }, 500);
        }

        setIsTransitioning(true);
        setIsDark((prev) => !prev);

        setTimeout(() => {
            setIsTransitioning(false);
        }, 500);
    };

    return (
        <ThemeContext.Provider value={{ isDark, toggleTheme, isTransitioning }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
}
