import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight } from "lucide-react";
import heroWan from "@/assets/hero-wan.jpg";
import heroOpensource from "@/assets/hero-opensource.jpg";

export function HeroSection() {
  return (
    <section className="container mx-auto px-6 py-8 max-w-screen-xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[400px]">
        {/* WAN 2.2 Card */}
        <div 
          className="relative overflow-hidden rounded-2xl bg-cover bg-center p-8 flex flex-col justify-between transition-spring hover:scale-[1.02] shadow-elevation"
          style={{ backgroundImage: `url(${heroWan})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/30 to-transparent" />
          <div className="relative z-10">
            <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-white/20">
              FEATURED MODEL
            </Badge>
            <h2 className="text-5xl font-bold text-white mb-2">WAN 2.2</h2>
            <p className="text-xl text-white mb-4 font-medium">
              WAN 2.2 Image generation
            </p>
            <p className="text-white/80 text-sm max-w-md leading-relaxed">
              Generate complex images with the latest and most advanced
              WAN 2.2 model. Enhanced prompt adherence and ultra-
              high quality outputs for professional use.
            </p>
          </div>
          <div className="relative z-10 flex justify-between items-end">
            <Button variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
              Try WAN 2.2
            </Button>
          </div>
        </div>

        {/* Open Source Card */}
        <div 
          className="relative overflow-hidden rounded-2xl bg-cover bg-center p-8 flex flex-col justify-between transition-spring hover:scale-[1.02] shadow-elevation"
          style={{ backgroundImage: `url(${heroOpensource})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/30 to-transparent" />
          <div className="relative z-10">
            <Badge variant="secondary" className="mb-4 bg-blue-500/80 text-white border-blue-400/30">
              OS MODEL
            </Badge>
            <h2 className="text-5xl font-bold text-white mb-2">Open Sour</h2>
            <p className="text-xl text-white mb-4 font-medium">
              FLUX.1 Krea
            </p>
            <p className="text-white/80 text-sm max-w-md leading-relaxed">
              Fine tuned by our engineers to FLUX Krea mixed model. Source
              available on HuggingFace. Run our model anywhere you'd like the technical aspects of...
            </p>
          </div>
          <div className="relative z-10 flex justify-between items-end">
            <Button variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
              Download
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation dots */}
      <div className="flex justify-center items-center mt-6 gap-4">
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <div className="flex gap-2">
          <div className="w-2 h-2 rounded-full bg-primary" />
          <div className="w-2 h-2 rounded-full bg-muted-foreground/30" />
        </div>
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </section>
  );
}