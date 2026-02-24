'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HotForge } from '@/components/icons';
import { cn } from '@/lib/utils';
import { categories } from '@/lib/data';
import { Separator } from '../ui/separator';

interface MobileNavProps {
  closeMenu: () => void;
}

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/categories', label: 'Categorias' },
  { href: '/videos', label: 'Vídeos' },
];

export function MobileNav({ closeMenu }: MobileNavProps) {
  const pathname = usePathname();

  const handleLinkClick = (href: string) => {
    if (pathname !== href) {
      closeMenu();
    }
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center border-b pb-4">
        <Link href="/" className="flex items-center" onClick={() => handleLinkClick('/')}>
          <HotForge className="mr-2 h-6 w-6 text-primary" />
          <span className="font-bold text-lg">HotForge Deals</span>
        </Link>
      </div>
      <nav className="flex-grow mt-4 flex flex-col gap-4">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => handleLinkClick(link.href)}
            className={cn(
              'text-lg font-medium transition-colors hover:text-primary',
              pathname === link.href ? 'text-primary' : 'text-foreground/70'
            )}
          >
            {link.label}
          </Link>
        ))}
        <Separator className='my-2' />
        <h4 className="text-lg font-semibold">Categorias</h4>
        {categories.map((category) => (
           <Link
            key={category.slug}
            href={`/category/${category.slug}`}
            onClick={() => handleLinkClick(`/category/${category.slug}`)}
            className={cn(
              'text-lg font-medium transition-colors hover:text-primary',
              pathname === `/category/${category.slug}` ? 'text-primary' : 'text-foreground/70'
            )}
          >
            {category.name}
          </Link>
        ))}
      </nav>
      <div className="border-t pt-4">
        <p className="text-center text-sm text-muted-foreground">© {new Date().getFullYear()} HotForge Deals</p>
      </div>
    </div>
  );
}
