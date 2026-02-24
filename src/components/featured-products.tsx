import { products } from "@/lib/data";
import { ProductCard } from "./product-card";

export function FeaturedProducts() {
  const featuredProducts = products.slice(0, 8); // Display first 8 products

  return (
    <section id="featured-deals" className="py-12 md:py-20">
      <div className="container">
        <h2 className="mb-8 text-center text-3xl font-bold md:text-4xl">
          Destaques da Semana
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
