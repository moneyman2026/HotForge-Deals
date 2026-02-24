import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card } from "@/components/ui/card";

export function CategoriesSection() {
  return (
    <section className="bg-secondary py-12 md:py-20">
      <div className="container">
        <h2 className="mb-8 text-center text-3xl font-bold md:text-4xl">
          Navegue por Categorias
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const categoryImage = PlaceHolderImages.find(
              (img) => img.id === category.imageId
            );
            return (
              <Link key={category.id} href={`/category/${category.slug}`}>
                <Card className="group relative h-48 transform overflow-hidden rounded-lg shadow-md transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                  {categoryImage && (
                    <Image
                      src={categoryImage.imageUrl}
                      alt={category.name}
                      fill
                      className="object-cover transition-opacity duration-300 group-hover:opacity-90"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      data-ai-hint={categoryImage.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 bg-black/40 transition-colors duration-300 group-hover:bg-black/50" />
                  <div className="relative z-10 flex h-full items-center justify-center">
                    <h3 className="text-2xl font-bold text-white">
                      {category.name}
                    </h3>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
