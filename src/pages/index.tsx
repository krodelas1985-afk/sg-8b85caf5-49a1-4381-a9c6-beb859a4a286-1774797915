import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Zap, Shield, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <>
      <SEO 
        title="Next.js App - Modern Web Development"
        description="Build fast, scalable applications with Next.js, React, and TypeScript"
        image="/og-image.png"
      />
      
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-hero text-white">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40"></div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
            <div className="text-center space-y-8 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-medium animate-scale-in">
                <Sparkles className="w-4 h-4 text-accent" />
                <span>Powered by Next.js 15</span>
              </div>
              
              <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight animate-slide-up">
                Build the Future
                <br />
                <span className="bg-gradient-to-r from-accent to-blue-400 bg-clip-text text-transparent">
                  One Component at a Time
                </span>
              </h1>
              
              <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-300 animate-slide-up" style={{ animationDelay: "0.1s" }}>
                Create blazing-fast, production-ready applications with the power of React, TypeScript, and modern web technologies.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up" style={{ animationDelay: "0.2s" }}>
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-semibold px-8 shadow-elevated group">
                  Get Started
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 font-semibold px-8">
                  View Documentation
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 sm:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-16">
              <h2 className="font-heading text-4xl sm:text-5xl font-bold text-foreground">
                Everything You Need
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Built with modern technologies and best practices for optimal performance and developer experience.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-2 hover:border-accent/50 transition-all duration-300 hover:shadow-elevated group">
                <CardContent className="pt-8 pb-8 space-y-4">
                  <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold">Lightning Fast</h3>
                  <p className="text-muted-foreground">
                    Optimized performance with automatic code splitting, image optimization, and server-side rendering.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-accent/50 transition-all duration-300 hover:shadow-elevated group">
                <CardContent className="pt-8 pb-8 space-y-4">
                  <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold">Type Safe</h3>
                  <p className="text-muted-foreground">
                    Full TypeScript support ensures your code is reliable, maintainable, and catches errors early.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-accent/50 transition-all duration-300 hover:shadow-elevated group">
                <CardContent className="pt-8 pb-8 space-y-4">
                  <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold">Beautiful UI</h3>
                  <p className="text-muted-foreground">
                    Pre-built components with Tailwind CSS and shadcn/ui for stunning, accessible interfaces.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-secondary/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-foreground">
              Ready to Build Something Amazing?
            </h2>
            <p className="text-lg text-muted-foreground">
              Start your next project with a solid foundation and ship faster than ever.
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 shadow-lg">
              Start Building Now
            </Button>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center text-muted-foreground">
              <p>© 2026 Next.js App. Built with Next.js, TypeScript, and Tailwind CSS.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}