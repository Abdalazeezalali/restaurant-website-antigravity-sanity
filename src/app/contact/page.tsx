import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MapPin, Phone, MessageSquare } from "lucide-react"

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="pt-32 pb-24 container mx-auto px-4">
        <div className="space-y-4 mb-16 text-center">
          <h2 className="text-primary font-bold uppercase tracking-widest text-sm">Get in Touch</h2>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter">CONTACT HUB</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="space-y-8">
            <div className="bg-card border border-white/5 rounded-3xl p-8 space-y-6">
              <h3 className="text-2xl font-bold text-primary italic">SEND A PULSE</h3>
              <form className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="Agent Smith" className="bg-background/50 border-white/10" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Neural Email</Label>
                  <Input id="email" type="email" placeholder="smith@matrix.com" className="bg-background/50 border-white/10" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message Payload</Label>
                  <Textarea id="message" placeholder="Type your inquiry here..." className="bg-background/50 border-white/10 min-h-[150px]" />
                </div>
                <Button className="w-full bg-primary text-primary-foreground h-12 font-bold group">
                  TRANSMIT MESSAGE <MessageSquare className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>
            </div>
          </div>

          <div className="space-y-8">
            <div className="grid gap-6">
              <div className="flex gap-6 p-6 bg-card/50 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Grid Location</h4>
                  <p className="text-muted-foreground text-sm">Suite 101, Crystal Tower<br />Neo-Tokyo Sector 4</p>
                </div>
              </div>

              <div className="flex gap-6 p-6 bg-card/50 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Voice Link</h4>
                  <p className="text-muted-foreground text-sm">+81 (03) 555-NEON</p>
                </div>
              </div>

              <div className="flex gap-6 p-6 bg-card/50 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Direct Data</h4>
                  <p className="text-muted-foreground text-sm">hello@neon-bites.com</p>
                </div>
              </div>
            </div>

            <div className="aspect-video rounded-3xl overflow-hidden border border-white/10 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
              <img 
                src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=2144" 
                alt="City Map" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <footer className="py-12 border-t border-white/5 text-center text-xs text-muted-foreground tracking-widest uppercase">
        &copy; 2026 NEON BITES BISTRO. ALL RIGHTS RESERVED.
      </footer>
    </main>
  )
}
