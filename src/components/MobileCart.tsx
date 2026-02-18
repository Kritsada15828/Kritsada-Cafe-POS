'use client';

import { ShoppingBag } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Cart } from './Cart';

export function MobileCart() {
  const { itemCount } = useCart();

  return (
    <div className="md:hidden">
      <Sheet>
        <SheetTrigger asChild>
          <Button
            size="lg"
            className="fixed bottom-4 right-4 z-50 h-16 w-16 rounded-full shadow-xl"
          >
            <ShoppingBag className="h-7 w-7" />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-destructive text-xs font-bold text-destructive-foreground">
                {itemCount}
              </span>
            )}
            <span className="sr-only">Open Cart</span>
          </Button>
        </SheetTrigger>
        <SheetContent className="flex w-full flex-col p-4 sm:max-w-md">
          <Cart />
        </SheetContent>
      </Sheet>
    </div>
  );
}
