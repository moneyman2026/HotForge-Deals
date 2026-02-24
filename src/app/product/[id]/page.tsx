import Image from "next/image";
import { notFound } from "next/navigation";
import { products } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProductCard } from "@/components/product-card";
import { RatingStars } from "@/components/rating-stars";
import { Separator } from "@/components/ui/separator";

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  const productImage = PlaceHolderImages.find((img) => img.id === product.imageId);
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="container py-12 md:py-16">
      <div className="grid gap-8 md:grid-cols-2 lg:gap-16">
        <div className="relative aspect-square w-full md:aspect-auto md:h-full">
          {productImage && (
            <Image
              src={productImage.imageUrl}
              alt={product.name}
              fill
              className="rounded-lg object-contain"
              sizes="(max-width: 768px) 100vw, 50vw"
              data-ai-hint={productImage.imageHint}
            />
          )}
        </div>
        <div className="flex flex-col gap-6">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{product.name}</h1>
          <div className="flex items-center gap-4">
            <RatingStars rating={product.rating} />
            <div className="text-sm text-muted-foreground">
              {product.rating.toFixed(1)} de 5 estrelas
            </div>
          </div>
          <div className="flex items-baseline gap-4">
            <span className="text-4xl font-bold text-primary">R${product.price.toFixed(2)}</span>
            {product.oldPrice && (
              <span className="text-xl text-muted-foreground line-through">
                R${product.oldPrice.toFixed(2)}
              </span>
            )}
          </div>
          <p className="text-muted-foreground">{product.description}</p>
          <Button asChild size="lg" className="w-full bg-accent text-lg text-accent-foreground hover:bg-accent/90">
            <a href={product.affiliateLink} target="_blank" rel="noopener noreferrer">
              Comprar Agora
            </a>
          </Button>

          <Card>
            <CardHeader>
              <CardTitle>Especificações</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                {Object.entries(product.specs).map(([key, value]) => (
                  <li key={key} className="flex justify-between">
                    <span className="font-medium text-muted-foreground">{key}:</span>
                    <span>{value}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      <Separator className="my-12 md:my-16" />

      <div>
        <h2 className="mb-8 text-2xl font-bold tracking-tight md:text-3xl">Produtos Relacionados</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((relatedProduct) => (
            <ProductCard key={relatedProduct.id} product={relatedProduct} />
          ))}
        </div>
      </div>
    </div>
  );
}
