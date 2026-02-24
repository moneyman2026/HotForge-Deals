import { products, categories } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const category = categories.find((c) => c.slug === slug);
  const categoryProducts = products.filter((p) => p.category === slug);

  if (!category) {
    notFound();
  }

  return (
    <div className="container py-12 md:py-16">
      <h1 className="mb-8 text-3xl font-bold tracking-tight md:text-4xl">
        {category.name}
      </h1>
      {categoryProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categoryProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="text-center text-muted-foreground">
          Nenhum produto encontrado nesta categoria.
        </p>
      )}
    </div>
  );
}
