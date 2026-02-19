import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-32 pb-24 container mx-auto px-4 max-w-4xl">
        <div className="space-y-4 mb-12 text-center">
          <h2 className="text-primary font-bold uppercase tracking-widest text-sm">Secure Portal</h2>
          <h1 className="text-5xl font-bold tracking-tighter">CHECKOUT</h1>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <div className="bg-card border border-white/5 rounded-2xl p-8 space-y-6">
              <h3 className="text-xl font-bold border-b border-white/10 pb-4">Delivery Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" placeholder="John" className="bg-background/50" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" placeholder="Wick" className="bg-background/50" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Digital Address (Delivery)</Label>
                <Input id="address" placeholder="Sector 7, Neo-Tokyo" className="bg-background/50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Delivery Notes</Label>
                <Textarea id="notes" placeholder="Drop off at the charging station..." className="bg-background/50 min-h-[100px]" />
              </div>
            </div>

            <div className="bg-card border border-white/5 rounded-2xl p-8 space-y-6">
              <h3 className="text-xl font-bold border-b border-white/10 pb-4">Payment Method</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 border border-primary/30 bg-primary/5 rounded-xl">
                  <div className="w-4 h-4 rounded-full border-2 border-primary flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <span className="font-medium">Cyber-Credits / Crypto</span>
                </div>
                <div className="flex items-center gap-4 p-4 border border-white/10 rounded-xl opacity-50 cursor-not-allowed">
                  <div className="w-4 h-4 rounded-full border-2 border-white/20" />
                  <span className="font-medium">Legacy Credit Card</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-card border border-white/5 rounded-2xl p-8 sticky top-28">
              <h3 className="text-xl font-bold border-b border-white/10 pb-4 mb-6">Summary</h3>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>$0.00</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Delivery Flux</span>
                  <span>$4.00</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-4 border-t border-white/10 text-primary">
                  <span>Total</span>
                  <span>$4.00</span>
                </div>
              </div>
              <Button className="w-full bg-primary text-primary-foreground h-14 font-extrabold text-lg">
                COMPLETE ORDER
              </Button>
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
