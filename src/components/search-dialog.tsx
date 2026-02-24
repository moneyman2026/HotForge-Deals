"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { products, type Product } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ScrollArea } from "./ui/scroll-area";
import { useDebounce } from "@/hooks/use-debounce";

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);
  const [results, setResults] = useState<Product[]>([]);

  useEffect(() => {
    if (debouncedQuery.length > 1) {
      const searchResults = products.filter((product) =>
        product.name.toLowerCase().includes(debouncedQuery.toLowerCase())
      );
      setResults(searchResults);
    } else {
      setResults([]);
    }
  }, [debouncedQuery]);
  
  // Reset search when dialog closes
  useEffect(() => {
    if (!open) {
      setQuery("");
      setResults([]);
    }
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle>Buscar Produtos</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4">
          <Input
            placeholder="O que você está procurando?"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <ScrollArea className="h-[400px]">
            {results.length > 0 ? (
              <div className="space-y-4">
                {results.map((product) => {
                  const productImage = PlaceHolderImages.find(
                    (img) => img.id === product.imageId
                  );
                  return (
                    <Link
                      key={product.id}
                      href={`/product/${product.id}`}
                      className="flex items-center gap-4 rounded-md p-2 hover:bg-secondary"
                      onClick={() => onOpenChange(false)}
                    >
                      <div className="relative h-16 w-16 flex-shrink-0">
                        {productImage && (
                          <Image
                            src={productImage.imageUrl}
                            alt={product.name}
                            fill
                            className="rounded-md object-cover"
                          />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-primary">R${product.price.toFixed(2)}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              query.length > 1 && (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  Nenhum resultado encontrado.
                </p>
              )
            )}
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
}
