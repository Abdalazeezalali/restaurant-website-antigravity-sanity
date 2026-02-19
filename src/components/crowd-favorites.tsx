import { client, urlFor } from "@/lib/sanity"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

async function getMenuItems() {
  const query = `*[_type == "menuItem"] | order(_createdAt desc) [0...4]`
  try {
    const data = await client.fetch(query)
    return data
  } catch (error) {
    console.error("Failed to fetch menu items:", error)
    return []
  }
}

export async function CrowdFavorites() {
  const items = await getMenuItems()

  return (
    <section id="favorites" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div className="space-y-4">
            <h2 className="text-primary font-bold uppercase tracking-widest text-sm">Most Wanted</h2>
            <h3 className="text-4xl md:text-5xl font-bold tracking-tight">CROWD FAVORITES</h3>
          </div>
          <p className="text-muted-foreground max-w-sm">
            The most downloaded flavors in the sector. 
            Updated hourly from the central grid.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item: any) => (
            <Card key={item._id} className="bg-card border-white/5 overflow-hidden group hover:border-primary/30 transition-all duration-500">
              <CardHeader className="p-0 overflow-hidden aspect-[4/5]">
                <img 
                  src={urlFor(item.image).url()} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </CardHeader>
              <CardContent className="p-6 space-y-2">
                <div className="flex justify-between items-start">
                  <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
                    {item.category || 'Popular'}
                  </Badge>
                  <span className="text-primary font-bold">${item.price}</span>
                </div>
                <CardTitle className="text-xl tracking-tight group-hover:text-primary transition-colors">
                  {item.name}
                </CardTitle>
              </CardContent>
              <CardFooter className="px-6 pb-6 pt-0">
                <Button className="w-full bg-secondary hover:bg-primary/20 transition-colors border border-white/10 group-hover:border-primary/50">
                  Quick View
                </Button>
              </CardFooter>
            </Card>
          ))}

          {items.length === 0 && (
            <div className="col-span-full py-20 text-center border border-dashed border-white/10 rounded-2xl">
              <p className="text-muted-foreground">Initializing food data... Add items in <Link href="/admin" className="text-primary underline">Sanity Studio</Link></p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
