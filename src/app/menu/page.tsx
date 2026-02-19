import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { client, urlFor } from "@/lib/sanity"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

async function getMenuItems() {
  const query = `*[_type == "menuItem"] | order(category asc)`
  try {
    const data = await client.fetch(query)
    return data
  } catch (error) {
    console.error("Failed to fetch menu items:", error)
    return []
  }
}

export default async function MenuPage() {
  const items = await getMenuItems()

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-32 pb-24 container mx-auto px-4">
        <div className="space-y-4 mb-16 text-center">
          <h2 className="text-primary font-bold uppercase tracking-widest text-sm">Full Selection</h2>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter">THE MENU</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our synthesized culinary palette. Each dish is a masterwork 
            of organic data and neon inspiration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {items.map((item: any) => (
            <Link key={item._id} href={`/menu/${item.slug?.current || item._id}`}>
              <Card className="bg-card border-white/5 overflow-hidden group hover:border-primary/30 transition-all duration-500 cursor-pointer h-full">
                <CardHeader className="p-0 overflow-hidden aspect-[4/5]">
                  {item.image ? (
                    <img 
                      src={urlFor(item.image).url()} 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full bg-secondary/20 flex items-center justify-center">
                      <span className="text-muted-foreground">No Image</span>
                    </div>
                  )}
                </CardHeader>
                <CardContent className="p-6 space-y-2">
                  <div className="flex justify-between items-start">
                    <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
                      {item.category || 'New'}
                    </Badge>
                    <span className="text-primary font-bold text-lg">${item.price}</span>
                  </div>
                  <CardTitle className="text-xl tracking-tight group-hover:text-primary transition-colors">
                    {item.name}
                  </CardTitle>
                </CardContent>
                <CardFooter className="px-6 pb-6 pt-0">
                  <div className="w-full py-3 text-center bg-secondary hover:bg-primary/20 transition-colors border border-white/10 group-hover:border-primary/50 text-foreground font-bold text-sm uppercase rounded-md">
                    View Details
                  </div>
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>

        {items.length === 0 && (
          <div className="py-24 text-center border border-dashed border-white/10 rounded-3xl">
            <h3 className="text-2xl font-bold mb-2">No menu items found</h3>
            <p className="text-muted-foreground">Make sure to seed your database with the provided script.</p>
          </div>
        )}
      </div>

      <footer className="py-12 border-t border-white/5 text-center text-xs text-muted-foreground tracking-widest uppercase">
        &copy; 2026 NEON BITES BISTRO. ALL RIGHTS RESERVED.
      </footer>
    </main>
  )
}
