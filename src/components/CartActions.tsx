'use client';

import { useCart } from '@/hooks/useCart';
import { useToast } from '@/hooks/use-toast';
import { Button } from './ui/button';
import { Save, Trash2, CreditCard } from 'lucide-react';

export function CartActions() {
  const { clearCart, total } = useCart();
  const { toast } = useToast();

  const handleHold = () => {
    toast({
      title: 'Order Held',
      description: 'The current order has been saved.',
    });
  };

  const handleCharge = () => {
    toast({
      title: 'Payment Processed',
      description: `Charged $${(total * 1.08).toFixed(2)}.`,
    });
    clearCart();
  };

  return (
    <div className="mt-4 space-y-2">
       <Button variant="default" size="lg" className="h-14 w-full text-lg font-bold" onClick={handleCharge}>
        <CreditCard className="mr-2 h-5 w-5" />
        Charge
      </Button>
      <div className="grid grid-cols-2 gap-2">
        <Button variant="outline" onClick={handleHold}>
          <Save className="mr-2 h-4 w-4" />
          Hold
        </Button>
        <Button variant="destructive" className="bg-destructive/20 text-destructive hover:bg-destructive/30 border border-destructive/30" onClick={clearCart}>
          <Trash2 className="mr-2 h-4 w-4" />
          Clear
        </Button>
      </div>
    </div>
  );
}
