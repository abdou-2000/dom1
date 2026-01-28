import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Index = () => {
  return (
    <section className="hero-section min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      </div>

      {/* Main content */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Name */}
          <h1 
            className="font-display text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 md:mb-10 opacity-0 animate-slide-up"
            style={{ lineHeight: '1.1' }}
          >
            <span className="text-gradient">Votre Nom</span>
          </h1>

          {/* Subtitle */}
          <p 
            className="font-body text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-14 md:mb-16 opacity-0 animate-slide-up animate-delay-100 leading-relaxed"
            style={{ letterSpacing: '0.02em' }}
          >
            Développeur créatif passionné par la création d'expériences numériques uniques et mémorables.
          </p>

          {/* CTA Button */}
          <div className="opacity-0 animate-slide-up animate-delay-200">
            <Button 
              variant="hero" 
              size="xl"
              className="px-10 py-7 text-lg font-medium tracking-wide"
            >
              Voir mes projets
              <ArrowRight className="ml-3 h-5 w-5" />
            </Button>
          </div>

          {/* Decorative line */}
          <div className="mt-24 md:mt-32 opacity-0 animate-fade-in animate-delay-300">
            <div className="w-px h-28 md:h-32 bg-gradient-to-b from-transparent via-primary/30 to-transparent mx-auto" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Index;
