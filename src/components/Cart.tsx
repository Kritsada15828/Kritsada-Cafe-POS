'use client';

import { useCart } from '@/hooks/useCart';
import { ShoppingCart } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';
import { CartItem } from './CartItem';
import { CartSummary } from './CartSummary';
import { CartActions } from './CartActions';
import { AiSuggestions } from './AiSuggestions';
import { Separator } from './ui/separator';

export function Cart() {
  const { items } = useCart();

  return (
    <div className="flex h-full flex-col">
      <h2 className="font-headline text-2xl font-semibold">Current Order</h2>
      {items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary">
            <ShoppingCart className="h-10 w-10 text-muted-foreground" />
          </div>
          <p className="font-semibold">Your cart is empty</p>
          <p className="max-w-xs text-sm text-muted-foreground">
            Select products from the list to add them to the order.
          </p>
        </div>
      ) : (
        <>
          <ScrollArea className="flex-1 -mr-4 pr-4 my-4">
            <div className="space-y-4">
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
          </ScrollArea>
          <Separator className="my-4" />
          <AiSuggestions />
          <div className="mt-auto pt-4">
            <CartSummary />
            <CartActions />
          </div>
        </>
      )}
    </div>
  );
}
