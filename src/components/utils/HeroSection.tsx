import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section className="container relative min-h-[calc(100vh-30rem)] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-background">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="stars absolute inset-0 opacity-70"></div>
        <div className="twinkling absolute inset-0"></div>
      </div>

      <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-4xl">
        <h1 className="pb-2 text-4xl sm:text-5xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-4 animate-fade-in-up">
          Unveil the Magic of Shopping
        </h1>
        <p className="text-xl sm:text-2xl md:text-3xl text-muted-foreground mb-8 animate-fade-in-up animation-delay-300">
          Discover Enchanting Products in Our Collection
        </p>
        <Button
          size="lg"
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-3 px-6 rounded-full transition duration-300 ease-in-out transform hover:scale-105 animate-fade-in-up animation-delay-600"
        >
          <Sparkles className="mr-2 h-5 w-5" />
          <Link to="/products"> Start Exploring</Link>
        </Button>
        <div className="absolute inset-0 flex items-center justify-center">
          <Sparkles className="text-primary/60 w-12 h-12 absolute -top-4 -left-4 sm:-top-7 sm:left-24 animate-pulse" />
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/80 pointer-events-none"></div>
    </section>
  );
}
