import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Share2, Eye } from "lucide-react";

const galleryItems = [
  {
    id: 1,
    title: "Cyberpunk Cityscape",
    model: "WAN 2.2",
    creator: "Alex Chen",
    likes: 1247,
    views: 8920,
    prompt: "Futuristic cyberpunk city with neon lights and flying cars at night",
    tags: ["cyberpunk", "city", "neon", "futuristic"],
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Abstract Digital Art",
    model: "FLUX.1 Krea",
    creator: "Sarah Kim",
    likes: 892,
    views: 5431,
    prompt: "Abstract geometric patterns with vibrant colors and flowing forms",
    tags: ["abstract", "digital", "geometric", "colorful"],
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Fantasy Landscape",
    model: "WAN 2.2",
    creator: "Mike Torres",
    likes: 1653,
    views: 12340,
    prompt: "Magical fantasy landscape with floating islands and waterfalls",
    tags: ["fantasy", "landscape", "magical", "nature"],
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Portrait Study",
    model: "FLUX.1 Krea", 
    creator: "Emma Wilson",
    likes: 743,
    views: 4201,
    prompt: "Realistic portrait of a person with dramatic lighting",
    tags: ["portrait", "realistic", "dramatic", "lighting"],
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop"
  },
  {
    id: 5,
    title: "Steampunk Machinery",
    model: "WAN 2.2",
    creator: "David Park",
    likes: 956,
    views: 6789,
    prompt: "Intricate steampunk mechanical device with gears and steam",
    tags: ["steampunk", "mechanical", "vintage", "industrial"],
    image: "https://images.unsplash.com/photo-1513828583688-c52646db42da?w=800&auto=format&fit=crop"
  },
  {
    id: 6,
    title: "Ocean Depths",
    model: "FLUX.1 Krea",
    creator: "Lisa Anderson",
    likes: 1129,
    views: 7892,
    prompt: "Underwater scene with mysterious creatures and bioluminescence",
    tags: ["ocean", "underwater", "mysterious", "bioluminescent"],
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&auto=format&fit=crop"
  }
];

const Gallery = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-6 py-8 max-w-screen-xl">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Community Gallery</h1>
          <p className="text-muted-foreground">Explore amazing creations from our AI community</p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {galleryItems.map((item) => (
                <div 
                  key={item.id} 
                  className="group relative overflow-hidden rounded-xl bg-card border border-border hover:shadow-elevation transition-smooth cursor-pointer break-inside-avoid"
                >
                  {/* Image */}
                  <div className="relative overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="flex gap-3">
                        <Button size="sm" variant="secondary" className="gap-2">
                          <Eye className="h-4 w-4" />
                          View
                        </Button>
                        <Button size="sm" variant="secondary" className="gap-2">
                          <Share2 className="h-4 w-4" />
                          Share
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <h3 className="font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {item.prompt}
                    </p>
                    
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-3">
                      {item.tags.slice(0, 3).map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    {/* Meta */}
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-3">
                        <span>by {item.creator}</span>
                        <Badge variant="outline" className="text-xs">
                          {item.model}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          <Heart className="h-3 w-3" />
                          <span>{item.likes}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          <span>{item.views}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Gallery;