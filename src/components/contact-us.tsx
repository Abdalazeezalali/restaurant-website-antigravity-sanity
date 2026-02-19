import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Mail, Phone, MapPin, Send } from "lucide-react"

export function ContactUs() {
  return (
    <section id="contact" className="py-24 relative">
       <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-1 space-y-12">
            <div className="space-y-4">
              <h2 className="text-primary font-bold uppercase tracking-widest text-sm">Get in Touch</h2>
              <h3 className="text-4xl font-bold tracking-tight">CONTACT US</h3>
              <p className="text-muted-foreground leading-relaxed">
                Connect your terminal to ours. We're always listening for feedback or reservation requests.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="h-12 w-12 rounded-xl border border-white/10 bg-card/50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest">Location</p>
                  <p className="font-semibold">Sector 7, Neo-City, 40404</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 group">
                <div className="h-12 w-12 rounded-xl border border-white/10 bg-card/50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest">Neural Link</p>
                  <p className="font-semibold">+1 (555) 000-NEON</p>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="h-12 w-12 rounded-xl border border-white/10 bg-card/50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest">Email</p>
                  <p className="font-semibold">hello@neonbites.city</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="p-8 md:p-12 rounded-3xl border border-white/10 bg-card/50 backdrop-blur-xl space-y-8">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-xs uppercase tracking-widest">Signal Name</Label>
                  <Input id="name" placeholder="Enter your name" className="bg-background/50 h-12 border-white/10 focus:border-primary/50" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-xs uppercase tracking-widest">Email Address</Label>
                  <Input id="email" type="email" placeholder="name@domain.com" className="bg-background/50 h-12 border-white/10 focus:border-primary/50" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message" className="text-xs uppercase tracking-widest">Neural Transmission</Label>
                <Textarea id="message" placeholder="How can we help you?" className="bg-background/50 min-h-[160px] border-white/10 focus:border-primary/50" />
              </div>
              <Button size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold h-14 text-lg">
                SEND MESSAGE <Send className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
