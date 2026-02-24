import Link from 'next/link';
import { HotForge } from '@/components/icons';
import { categories } from '@/lib/data';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t bg-card">
      <div className="container grid max-w-screen-2xl items-center gap-8 pb-8 pt-6 md:py-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 flex flex-col gap-4 md:col-span-1">
            <Link href="/" className="flex items-center space-x-2">
              <HotForge className="h-6 w-6 text-primary" />
              <span className="font-bold">HotForge Deals</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Curadoria de ofertas e produtos para facilitar suas compras.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="font-medium">Categorias</h4>
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/category/${category.slug}`}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {category.name}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="font-medium">Legal</h4>
            <Link
              href="/privacy-policy"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Política de Privacidade
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="font-medium">Disclaimer</h4>
            <p className="text-xs text-muted-foreground">
              Este site contém links de afiliados. Compras via nossos links geram comissão sem custo adicional para você.
            </p>
          </div>
        </div>
        <div className="border-t pt-6">
          <p className="text-center text-sm text-muted-foreground">
            &copy; {currentYear} HotForge Deals. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
