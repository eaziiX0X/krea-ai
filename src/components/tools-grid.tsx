import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Image, Video, Zap, RotateCcw, Brain, Target } from "lucide-react";

interface ToolItem {
  name: string;
  description: string;
  icon: React.ReactNode;
  badge?: string;
  badgeVariant?: "default" | "secondary" | "destructive" | "outline";
}

const tools: ToolItem[] = [
  {
    name: "Image",
    description: "Flux.1 with custom trained Lora to generate.",
    icon: <Image className="h-5 w-5" />,
    badge: "NEW",
    badgeVariant: "default"
  },
  {
    name: "Video",
    description: "Generate videos with Haiku, Pika, and more.",
    icon: <Video className="h-5 w-5" />
  },
  {
    name: "Realtime",
    description: "Real-time img2img rendering as a camera.",
    icon: <Zap className="h-5 w-5" />
  },
  {
    name: "Edit",
    description: "Try our newest edit with img2img without photos and generations.",
    icon: <RotateCcw className="h-5 w-5" />,
    badge: "NEW",
    badgeVariant: "default"
  },
  {
    name: "Motion Linting",
    description: "Edit with pioneering prompt coherence.",
    icon: <Brain className="h-5 w-5" />
  },
  {
    name: "Midjourney Linting",
    description: "Let your past midjourney models chains.",
    icon: <Target className="h-5 w-5" />,
    badge: "NEW",
    badgeVariant: "default"
  },
  {
    name: "Motion Transfer",
    description: "Make realistic generations.",
    icon: <Zap className="h-5 w-5" />,
    badge: "BETA",
    badgeVariant: "secondary"
  },
  {
    name: "Train",
    description: "Train your own lora to replicate your style, products, or characters.",
    icon: <Brain className="h-5 w-5" />
  }
];

export function ToolsGrid() {
  return (
    <section className="container mx-auto px-6 py-8 max-w-screen-xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold">Generate</h2>
        <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
          View all
          <ExternalLink className="h-3 w-3 ml-1" />
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {tools.map((tool, index) => (
          <div
            key={index}
            className="group relative p-4 rounded-xl border border-border bg-card hover:bg-card/80 transition-smooth cursor-pointer shadow-soft hover:shadow-elevation"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-secondary">
                  {tool.icon}
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">{tool.name}</span>
                    {tool.badge && (
                      <Badge variant={tool.badgeVariant} className="text-xs px-1.5 py-0.5 h-5">
                        {tool.badge}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="h-8 px-2 text-xs opacity-0 group-hover:opacity-100 transition-smooth">
                Open
              </Button>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {tool.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}