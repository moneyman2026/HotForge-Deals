import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RatingStars } from "./rating-stars";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const productImage = PlaceHolderImages.find((img) => img.id === product.imageId);

  return (
    <Card className="flex h-full transform flex-col overflow-hidden rounded-lg shadow-md transition-transform duration-300 hover:scale-105 hover:shadow-xl">
      <CardHeader className="p-0">
        <Link href={`/product/${product.id}`} className="block">
          <div className="relative aspect-[3/4] w-full">
            {productImage ? (
              <Image
                src={productImage.imageUrl}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                data-ai-hint={productImage.imageHint}
              />
            ) : (
              <div className="h-full w-full bg-muted" />
            )}
          </div>
        </Link>
      </CardHeader>
      <CardContent className="flex-grow p-4">
        <Link href={`/product/${product.id}`} className="block">
          <CardTitle className="mb-2 text-lg font-medium leading-tight hover:text-primary">
            {product.name}
          </CardTitle>
        </Link>
        <div className="flex items-center gap-2">
          <p className="text-2xl font-bold text-primary">
            R${product.price.toFixed(2)}
          </p>
          {product.oldPrice && (
            <p className="text-sm text-muted-foreground line-through">
              R${product.oldPrice.toFixed(2)}
            </p>
          )}
        </div>
        <div className="mt-2">
          <RatingStars rating={product.rating} />
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
          <a href={product.affiliateLink} target="_blank" rel="noopener noreferrer">
            Ver na Loja
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
