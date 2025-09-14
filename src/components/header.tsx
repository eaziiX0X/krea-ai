import { Hash, Home, Search, Bell, User, FolderOpen, HelpCircle } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { UserProfilePopup } from "@/components/user-profile-popup";
import { useState, useEffect, useRef } from "react";

export function Header() {
  const location = useLocation();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  // Close profile popup when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    }

    // Add event listener when the popup is open
    if (isProfileOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      // Prevent scrolling when popup is open
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    // Clean up
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'auto';
    };
  }, [isProfileOpen]);

  const toggleProfile = () => {
    setIsProfileOpen(!isProfileOpen);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 nav-blur">
        <div className="container mx-auto flex h-14 max-w-screen-xl items-center justify-between px-6">
          {/* Left section - Logo and nav */}
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2">
              <Hash className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-muted-foreground">
                beautivoiceinterface.co
              </span>
            </Link>
            
            <nav className="hidden md:flex items-center gap-1">
              <Button 
                variant={location.pathname === "/" ? "secondary" : "ghost"} 
                size="sm" 
                className="h-8 px-3"
                asChild
              >
                <Link to="/">
                  <Home className="h-4 w-4 mr-2" />
                  Home
                </Link>
              </Button>
              <Button 
                variant={location.pathname === "/browse" ? "secondary" : "ghost"} 
                size="sm" 
                className="h-8 px-3"
                asChild
              >
                <Link to="/browse">
                  <Search className="h-4 w-4 mr-2" />
                  Browse
                </Link>
              </Button>
              <Button 
                variant={location.pathname === "/pricing" ? "secondary" : "ghost"} 
                size="sm" 
                className="h-8 px-3"
                asChild
              >
                <Link to="/pricing">
                  Pricing
                </Link>
              </Button>
            </nav>
          </div>

          {/* Right section - Actions and profile */}
          <div className="flex items-center gap-2">
            <Button 
              variant={location.pathname === "/gallery" ? "secondary" : "ghost"} 
              size="sm" 
              className="h-8 w-8 p-0"
              asChild
            >
              <Link to="/gallery">
                <FolderOpen className="h-4 w-4" />
              </Link>
            </Button>
            <Button 
              variant={location.pathname === "/help" ? "secondary" : "ghost"} 
              size="sm" 
              className="h-8 w-8 p-0"
              asChild
            >
              <Link to="/help">
                <HelpCircle className="h-4 w-4" />
              </Link>
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-8 w-8 p-0 relative"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-white text-[10px] flex items-center justify-center">3</span>
            </Button>
            <ThemeToggle />
            <div ref={profileRef} className="relative">
              <Button 
                variant={isProfileOpen ? "secondary" : "ghost"} 
                size="sm" 
                className="h-8 w-8 p-0 rounded-full transition-all"
                onClick={toggleProfile}
                aria-label="User menu"
                aria-expanded={isProfileOpen}
              >
                <User className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>
      
      {/* User Profile Popup */}
      <UserProfilePopup 
        isOpen={isProfileOpen} 
        onClose={() => setIsProfileOpen(false)} 
      />
    </>
  );
}