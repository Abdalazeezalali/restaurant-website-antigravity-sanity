import { Badge } from "@/components/ui/badge"
import { CheckCircle2 } from "lucide-react"

export function ProductDetails() {
  return (
    <section id="details" className="py-24 bg-card/10 relative overflow-hidden">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
        <div className="order-2 md:order-1 relative">
           <div className="absolute -inset-4 bg-primary/20 rounded-full blur-3xl opacity-30 -z-10 animate-pulse"></div>
           <img 
            src="https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&q=80&w=2069" 
            alt="Signature Dish" 
            className="rounded-3xl border border-white/10 shadow-2xl skew-y-3 hover:skew-y-0 transition-transform duration-700"
          />
        </div>
        
        <div className="order-1 md:order-2 space-y-8">
          <Badge className="bg-primary/20 text-primary border-primary/30 uppercase tracking-widest px-4 py-1">
            Featured Spec
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            THE NEON <span className="text-primary italic">BURGER</span> v2.0
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Our masterpiece of synthesized protein and organic growth. 
            Layered with neon-infused glaze and bioluminescent greens. 
            A sensory experience beyond the physical realm.
          </p>
          
          <ul className="space-y-4 pt-4">
            {[
              "100% Organic Synthesized Protein",
              "Bioluminescent Signature Sauce",
              "Nanotech-Infused Toppings",
              "Memory-Enhancing Flavors"
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-foreground/90 font-medium">
                <CheckCircle2 className="text-primary h-5 w-5 shrink-0" />
                {feature}
              </li>
            ))}
          </ul>

          <div className="pt-8 grid grid-cols-2 gap-8 border-t border-white/5">
            <div>
              <p className="text-2xl font-bold text-primary">24h</p>
              <p className="text-xs text-muted-foreground uppercase tracking-widest">Growth Cycle</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">0%</p>
              <p className="text-xs text-muted-foreground uppercase tracking-widest">Waste Output</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
