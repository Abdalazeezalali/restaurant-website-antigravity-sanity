import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-primary/20 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-[150px] -z-10 animate-pulse delay-700" />

      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Now Serving Cyber-Food
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-[1.1]">
            FUTURE OF <br />
            <span className="text-primary italic">FLAVOR</span>
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-md leading-relaxed">
            Experience the neon-drenched culinary revolution. 
            Synthesized recipes. Pure organic passion.
            One bite to change your digital reality.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-extrabold px-8 h-14 text-lg cursor-pointer">
              GET STARTED <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10 h-14 px-8 text-lg cursor-pointer">
              VIEW MENU
            </Button>
          </div>
        </div>
        
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-transparent rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/10 bg-card/50 backdrop-blur-sm cursor-pointer group-hover:border-primary/30 transition-colors">
            <img 
              src="https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=2071" 
              alt="Cyber Burger" 
              className="object-cover w-full h-full grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700 hover:scale-105"
            />
          </div>
          
          {/* Floating Stats */}
          <div className="absolute -bottom-6 -left-6 p-4 rounded-xl border border-white/10 bg-background/80 backdrop-blur-lg shadow-2xl">
            <p className="text-primary font-bold text-2xl tracking-tighter">4.9/5</p>
            <p className="text-xs text-muted-foreground uppercase tracking-widest">User Rating</p>
          </div>
        </div>
      </div>
    </section>
  )
}
