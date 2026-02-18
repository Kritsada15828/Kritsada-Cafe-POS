'use client';

import { useCart } from '@/hooks/useCart';

export function CartSummary() {
  const { total } = useCart();
  const tax = total * 0.08; // Mock 8% tax
  const finalTotal = total + tax;

  return (
    <div className="space-y-2 text-sm">
      <div className="flex justify-between">
        <span className="text-muted-foreground">Subtotal</span>
        <span>${total.toFixed(2)}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-muted-foreground">Tax (8%)</span>
        <span>${tax.toFixed(2)}</span>
      </div>
      <div className="flex justify-between border-t pt-2 text-lg font-bold">
        <span>Total</span>
        <span>${finalTotal.toFixed(2)}</span>
      </div>
    </div>
  );
}
