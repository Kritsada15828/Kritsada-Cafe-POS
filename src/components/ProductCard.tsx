'use client';

import Image from 'next/image';
import { PlusCircle } from 'lucide-react';
import { Product } from '@/lib/types';
import { useCart } from '@/hooks/useCart';

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Badge } from './ui/badge';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <TooltipProvider delayDuration={200}>
      <Card className="group flex h-full flex-col overflow-hidden transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/10">
        <CardHeader className="p-0">
          <Dialog>
            <DialogTrigger asChild>
              <div className="relative h-40 w-full cursor-pointer overflow-hidden">
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                  data-ai-hint={product.imageHint}
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </DialogTrigger>
            <DialogContent className="max-w-3xl p-0">
              <div className="relative aspect-video w-full">
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  className="object-contain"
                />
              </div>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent className="flex-1 p-4">
          <CardTitle className="mb-2 truncate text-base font-semibold">
            {product.name}
          </CardTitle>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="flex flex-wrap gap-1">
                {product.ingredients.slice(0, 3).map((ing) => (
                  <Badge key={ing} variant="secondary" className="text-xs">
                    {ing}
                  </Badge>
                ))}
                {product.ingredients.length > 3 && (
                   <Badge variant="secondary" className="text-xs">
                    +{product.ingredients.length - 3} more
                  </Badge>
                )}
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <p className="max-w-xs">{product.ingredients.join(', ')}</p>
            </TooltipContent>
          </Tooltip>
        </CardContent>
        <CardFooter className="flex items-center justify-between p-4 pt-0">
          <p className="text-lg font-bold text-primary">
            ${product.price.toFixed(2)}
          </p>
          <button
            onClick={() => addToCart(product)}
            aria-label={`Add ${product.name} to cart`}
            className="rounded-full p-1 text-primary opacity-80 transition-all hover:opacity-100 group-hover:bg-primary/10"
          >
            <PlusCircle className="h-7 w-7" />
          </button>
        </CardFooter>
      </Card>
    </TooltipProvider>
  );
}
