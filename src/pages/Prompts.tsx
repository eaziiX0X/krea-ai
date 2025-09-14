import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, ArrowUpDown, Heart, MessageSquare, Zap } from "lucide-react";

const promptCategories = [
  "All",
  "Popular",
  "Trending",
  "New",
  "Art",
  "Photography",
  "Design",
  "3D",
  "Anime"
];

const prompts = [
  {
    id: 1,
    title: "Cyberpunk City at Night",
    description: "A futuristic cyberpunk city with neon lights, rain-soaked streets, and towering skyscrapers with holographic advertisements.",
    tags: ["cyberpunk", "cityscape", "neon", "futuristic"],
    likes: 1247,
    comments: 342,
    author: "Alex Chen",
    model: "WAN 2.2",
    exampleImage: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400"
  },
  {
    id: 2,
    title: "Magical Forest Clearing",
    description: "A serene forest clearing with bioluminescent plants, fireflies, and a small wooden cabin with warm light coming from the windows.",
    tags: ["fantasy", "nature", "magical", "peaceful"],
    likes: 892,
    comments: 156,
    author: "Sarah Kim",
    model: "FLUX.1 Krea",
    exampleImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400"
  },
  {
    id: 3,
    title: "Steampunk Airship",
    description: "A detailed steampunk airship with brass fittings, wooden decks, and large propellers, flying through cloudy skies.",
    tags: ["steampunk", "airship", "mechanical", "vintage"],
    likes: 1653,
    comments: 423,
    author: "Mike Torres",
    model: "WAN 2.2",
    exampleImage: "https://images.unsplash.com/photo-1513828583688-c52646db42da?w=400"
  },
  {
    id: 4,
    title: "Portrait with Dramatic Lighting",
    description: "A photorealistic portrait of a person with dramatic Rembrandt lighting, high contrast, and detailed skin texture.",
    tags: ["portrait", "realistic", "photography", "lighting"],
    likes: 743,
    comments: 198,
    author: "Emma Wilson",
    model: "FLUX.1 Krea",
    exampleImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400"
  },
  {
    id: 5,
    title: "Underwater Coral Reef",
    description: "A vibrant coral reef teeming with colorful fish, sea turtles, and rays of sunlight piercing through the water.",
    tags: ["underwater", "nature", "ocean", "colorful"],
    likes: 1129,
    comments: 267,
    author: "David Park",
    model: "WAN 2.2",
    exampleImage: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400"
  },
  {
    id: 6,
    title: "Sci-Fi Space Station",
    description: "A massive space station in orbit around a ringed planet, with shuttles coming and going from docking bays.",
    tags: ["scifi", "space", "futuristic", "technology"],
    likes: 2034,
    comments: 512,
    author: "Lisa Anderson",
    model: "WAN 2.2",
    exampleImage: "https://images.unsplash.com/photo-1506318137071-a8e06380a023?w=400"
  }
];

export default function Prompts() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-6 py-8 max-w-screen-xl">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Prompt Library</h1>
          <p className="text-muted-foreground">Discover and share powerful prompts for your AI creations</p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search prompts..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
            <Button variant="outline" className="gap-2">
              <ArrowUpDown className="h-4 w-4" />
              Sort
            </Button>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-8">
          {promptCategories.map((category) => (
            <Button
              key={category}
              variant="outline"
              size="sm"
              className="rounded-full"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Prompts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {prompts.map((prompt) => (
            <div 
              key={prompt.id}
              className="group relative overflow-hidden rounded-xl bg-card border border-border hover:shadow-elevation transition-shadow"
            >
              {/* Example Image */}
              <div className="h-48 overflow-hidden">
                <img 
                  src={prompt.exampleImage} 
                  alt={prompt.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              {/* Prompt Content */}
              <div className="p-5">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-semibold text-lg">{prompt.title}</h3>
                  <Badge variant="outline">{prompt.model}</Badge>
                </div>
                
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  {prompt.description}
                </p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {prompt.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                
                {/* Actions */}
                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Heart className="h-4 w-4" />
                      <span>{prompt.likes.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageSquare className="h-4 w-4" />
                      <span>{prompt.comments}</span>
                    </div>
                    <span>by {prompt.author}</span>
                  </div>
                  <Button size="sm" variant="ghost" className="gap-1">
                    <Zap className="h-4 w-4" />
                    Use
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Load More */}
        <div className="mt-10 text-center">
          <Button variant="outline" className="px-8">
            Load More Prompts
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
