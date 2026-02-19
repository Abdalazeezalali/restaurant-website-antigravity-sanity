import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { CrowdFavorites } from "@/components/crowd-favorites"
import { ProductDetails } from "@/components/product-details"
import { ContactUs } from "@/components/contact-us"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <CrowdFavorites />
      <ProductDetails />
      <ContactUs />

      <footer className="py-12 border-t border-white/5 text-center text-xs text-muted-foreground tracking-widest uppercase">
        &copy; 2026 NEON BITES BISTRO. ALL RIGHTS RESERVED.
      </footer>
    </main>
  )
}
