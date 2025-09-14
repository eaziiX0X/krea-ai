import { useState } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Filter, Grid, List, Sparkles, Zap, Brain } from "lucide-react";

const categories = [
  { name: "All Models", count: 156, active: true },
  { name: "Image Generation", count: 45, active: false },
  { name: "Video Creation", count: 23, active: false },
  { name: "Text Processing", count: 34, active: false },
  { name: "Audio Tools", count: 18, active: false },
  { name: "Open Source", count: 36, active: false }
];

const models = [
  {
    name: "WAN 2.2 Pro",
    description: "Advanced image generation with enhanced prompt adherence",
    category: "Image Generation",
    rating: 4.9,
    users: "2.1M",
    badges: ["Featured", "Latest"]
  },
  {
    name: "FLUX.1 Krea",
    description: "Open source model for creative professionals",
    category: "Image Generation", 
    rating: 4.7,
    users: "856K",
    badges: ["Open Source"]
  },
  {
    name: "VideoGen AI",
    description: "Create stunning videos from text prompts",
    category: "Video Creation",
    rating: 4.6,
    users: "432K",
    badges: ["New"]
  },
  {
    name: "Motion Transfer",
    description: "Transfer motion between videos with AI precision",
    category: "Video Creation",
    rating: 4.8,
    users: "298K",
    badges: ["Beta"]
  },
  {
    name: "AudioCraft Pro",
    description: "Generate music and sound effects from text",
    category: "Audio Tools",
    rating: 4.5,
    users: "156K",
    badges: ["Premium"]
  },
  {
    name: "CodeAssist AI", 
    description: "AI-powered code generation and debugging",
    category: "Text Processing",
    rating: 4.7,
    users: "789K",
    badges: ["Developer"]
  }
];

const Browse = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-6 py-8 max-w-screen-xl">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Browse AI Models</h1>
          <p className="text-muted-foreground">Discover and explore cutting-edge AI tools and models</p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row gap-6 mb-8">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search models, categories, or features..."
                className="pl-10 h-12"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              Filters
            </Button>
            <div className="flex border rounded-lg p-1">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="px-3"
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="px-3"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Categories */}
          <div className="lg:w-64">
            <h3 className="font-semibold mb-4">Categories</h3>
            <div className="space-y-2">
              {categories.map((category, index) => (
                <Button
                  key={index}
                  variant={category.active ? "secondary" : "ghost"}
                  className="w-full justify-between h-10"
                >
                  <span className="text-sm">{category.name}</span>
                  <Badge variant="outline" className="text-xs">
                    {category.count}
                  </Badge>
                </Button>
              ))}
            </div>
          </div>

          {/* Models Grid/List */}
          <div className="flex-1">
            <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" : "space-y-4"}>
              {models.map((model, index) => (
                <Card key={index} className="group hover:shadow-elevation transition-smooth cursor-pointer">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-1">{model.name}</CardTitle>
                        <CardDescription className="text-sm">{model.description}</CardDescription>
                      </div>
                      <div className="flex gap-1 ml-3">
                        {model.badges.map((badge, badgeIndex) => (
                          <Badge 
                            key={badgeIndex} 
                            variant={badge === "Featured" ? "default" : "outline"}
                            className="text-xs"
                          >
                            {badge}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                      <span>{model.category}</span>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          <Sparkles className="h-3 w-3" />
                          <span>{model.rating}</span>
                        </div>
                        <span>{model.users} users</span>
                      </div>
                    </div>
                    <Button className="w-full" variant="outline">
                      Try Model
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Browse;