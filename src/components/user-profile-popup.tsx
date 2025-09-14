import { User, Settings, LogOut, CreditCard, HelpCircle, Moon, Sun } from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { useTheme } from "next-themes";
import { useNavigate, Link } from "react-router-dom";

interface UserProfilePopupProps {
  isOpen: boolean;
  onClose: () => void;
  user?: {
    name: string;
    email: string;
    avatar?: string;
    plan: string;
  };
}

export function UserProfilePopup({ isOpen, onClose, user }: UserProfilePopupProps) {
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();

  // User data
  const userData = user || {
    name: "Abimbola Temitope",
    email: "xemrys001@gmail.com",
    plan: "Pro",
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-start justify-end pt-16"
      onClick={onClose}
    >
      <div 
        className="bg-popover text-popover-foreground rounded-lg shadow-lg w-80 border border-border overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={userData.avatar} />
              <AvatarFallback className="bg-primary/10 text-primary">
                {userData.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{userData.name}</p>
              <p className="text-xs text-muted-foreground truncate">{userData.email}</p>
            </div>
            <Button variant="outline" size="icon" className="h-8 w-8">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
          <div className="mt-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Current Plan</span>
              <span className="font-medium">{userData.plan}</span>
            </div>
            <div className="mt-1 w-full bg-secondary rounded-full h-1.5">
              <div className="bg-primary h-1.5 rounded-full w-3/4"></div>
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>75% used</span>
              <span>Upgrade</span>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="p-2">
          <Button 
            variant="ghost" 
            className="w-full justify-start gap-3 px-3 py-2 h-auto"
            onClick={() => navigate("/profile")}
          >
            <User className="h-4 w-4 opacity-70" />
            <span>Profile</span>
          </Button>
          
          <Button 
            variant="ghost" 
            className="w-full justify-start gap-3 px-3 py-2 h-auto"
            asChild
          >
            <Link to="/pricing">
              <CreditCard className="h-4 w-4 opacity-70" />
              <span>Billing & Plans</span>
            </Link>
          </Button>
          
          <Button 
            variant="ghost" 
            className="w-full justify-start gap-3 px-3 py-2 h-auto"
            onClick={() => {
              setTheme(theme === "dark" ? "light" : "dark");
              // Close the popup after theme change if needed
              // onClose();
            }}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 opacity-70" />
            ) : (
              <Moon className="h-4 w-4 opacity-70" />
            )}
            <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
          </Button>
          
          <Button 
            variant="ghost" 
            className="w-full justify-start gap-3 px-3 py-2 h-auto"
            onClick={() => navigate("/help")}
          >
            <HelpCircle className="h-4 w-4 opacity-70" />
            <span>Help & Support</span>
          </Button>
        </div>

        {/* Footer */}
        <div className="p-2 border-t border-border">
          <Button 
            variant="ghost" 
            className="w-full justify-start gap-3 px-3 py-2 h-auto text-destructive hover:text-destructive"
            onClick={() => {
              // Handle sign out
              console.log("Sign out");
              navigate("/login");
            }}
          >
            <LogOut className="h-4 w-4" />
            <span>Sign out</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
