import { client, urlFor } from "../../../lib/sanity"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, ArrowLeft, ShoppingCart } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

async function getProduct(slug: string) {
  // Query handles both slug.current and _id for maximum reliability
  const query = `*[_type == "menuItem" && (slug.current == $slug || _id == $slug)][0]`
  try {
    const data = await client.fetch(query, { slug })
    return data
  } catch (error) {
    console.error("Failed to fetch product:", error)
    return null
  }
}

export default async function ProductDetailsPage({ params }: { params: Promise<{ slug: string }> | any }) {
  // In Next.js 15+, params is a Promise
  const resolvedParams = await params;
  const product = await getProduct(resolvedParams.slug)

  if (!product) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-background text-foreground uppercase">
      <Navigation />
      
      <div className="pt-32 pb-24 container mx-auto px-4">
        <Link href="/menu" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-12 group transition-all cursor-pointer">
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          Back to Menu
        </Link>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="relative group">
            <div className="absolute -inset-4 bg-primary/20 rounded-full blur-3xl opacity-30 -z-10 animate-pulse"></div>
            <div className="rounded-3xl border border-white/10 overflow-hidden bg-card/50 backdrop-blur-sm shadow-2xl shadow-primary/5 cursor-pointer group-hover:border-primary/20 transition-colors">
              {product.image ? (
                <img 
                  src={urlFor(product.image).url()} 
                  alt={product.name} 
                  className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
                />
              ) : (
                <div className="aspect-square flex items-center justify-center bg-secondary/20">
                  <span className="text-muted-foreground">No Image</span>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <Badge className="bg-primary/20 text-primary border-primary/30 uppercase tracking-[0.2em] px-4 py-1">
                {product.category || 'Core Item'}
              </Badge>
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter italic">
                {product.name}
              </h1>
              <div className="flex items-center gap-6">
                <span className="text-4xl font-black text-primary italic font-mono drop-shadow-[0_0_10px_rgba(57,231,95,0.4)]">
                  ${product.price}
                </span>
                {product.slug?.current === resolvedParams.slug && (
                  <Badge variant="outline" className="border-primary/50 text-primary/70 text-[10px] uppercase">
                    Verified Sync
                  </Badge>
                )}
              </div>
            </div>

            <p className="text-white/60 text-xl leading-relaxed max-w-xl font-light normal-case italic">
              {product.description || "Our masterpiece of synthesized protein and organic growth. Layered with neon-infused glaze and bioluminescent greens. A sensory experience beyond the physical realm."}
            </p>

            <div className="space-y-4 pt-6 border-t border-white/10">
              <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-white/40">Specifications</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "100% Synthetic Protein",
                  "Bioluminescent Glaze",
                  "Nitro-Chilled Finish",
                  "Neural Flavor Profile"
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-white/80 font-medium text-sm">
                    <CheckCircle2 className="text-primary h-4 w-4 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8 flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary text-black hover:shadow-[0_0_20px_rgba(57,231,95,0.6)] font-black px-12 h-16 text-sm uppercase tracking-widest transition-all cursor-pointer">
                Add to Grid <ShoppingCart className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <footer className="py-12 border-t border-white/5 text-center text-[10px] text-white/20 tracking-[0.5em] uppercase font-bold">
        &copy; 2026 NEON BITES BISTRO // SECTOR 7G
      </footer>
    </main>
  )
}
