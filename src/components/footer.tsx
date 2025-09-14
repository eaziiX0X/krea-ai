import { Button } from "@/components/ui/button";
import { Hash, User, Folder } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-card/50">
      <div className="container mx-auto px-6 py-6 max-w-screen-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h3 className="text-sm font-medium">Gallery</h3>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="h-8 px-3">
                <User className="h-4 w-4 mr-2" />
                User
              </Button>
              <Button variant="ghost" size="sm" className="h-8 px-3" asChild>
                <a href="/prompts">
                  <Folder className="h-4 w-4 mr-2" />
                  Prompt
                </a>
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Hash className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Krea AI</span>
            </div>
            <div className="text-xs text-muted-foreground">
              curated by <span className="font-medium">Mobbin</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}