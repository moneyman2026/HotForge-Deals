import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function HeroSection() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-banner');

  return (
    <section className="relative h-[60vh] min-h-[400px] w-full animate-in fade-in-50">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
        <h1 className="text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
          Melhores Ofertas e Deals Atualizados Diariamente
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/80 md:text-xl">
          Descubra produtos selecionados com os melhores preços
        </p>
        <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
          <Link href="#featured-deals">Ver Deals Agora</Link>
        </Button>
      </div>
    </section>
  );
}
