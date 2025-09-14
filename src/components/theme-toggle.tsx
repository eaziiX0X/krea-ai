import { Moon, Sun, SunMoon } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const [isHovered, setIsHovered] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button variant="ghost" size="sm" className="w-10 px-0">
        <SunMoon className="h-4 w-4" />
      </Button>
    );
  }

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-10 h-10 p-0 overflow-hidden group"
      aria-label="Toggle theme"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={theme}
          initial={{ y: 20, opacity: 0, rotate: 90 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -20, opacity: 0, rotate: -90 }}
          transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 20 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          {theme === "light" ? (
            <Sun className="h-4 w-4 text-amber-500" />
          ) : (
            <Moon className="h-4 w-4 text-indigo-300" />
          )}
        </motion.div>
      </AnimatePresence>
      
      {/* Hover effect */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-br from-amber-200/20 to-indigo-300/20 opacity-0 dark:from-amber-200/10 dark:to-indigo-300/10"
        initial={{ opacity: 0 }}
        animate={{ 
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1.2 : 1
        }}
        transition={{ duration: 0.3 }}
      />
      
      {/* Ripple effect */}
      <motion.span 
        className="absolute inset-0 bg-amber-100/30 dark:bg-indigo-900/30 rounded-full"
        initial={{ scale: 0, opacity: 1 }}
        animate={{ 
          scale: isHovered ? 1 : 0, 
          opacity: 0 
        }}
        transition={{ 
          duration: 0.6,
          ease: "easeOut"
        }}
      />
    </Button>
  );
}