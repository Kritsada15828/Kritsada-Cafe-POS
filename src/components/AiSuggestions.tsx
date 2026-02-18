'use client';
import { useEffect, useState } from 'react';
import { useCart } from '@/hooks/useCart';
import { suggestAddons, SuggestAddonsOutput } from '@/ai/flows/suggest-addons-flow';
import { Button } from './ui/button';
import { Lightbulb, PlusCircle } from 'lucide-react';
import { products as allProducts } from '@/lib/mock-data';
import { Skeleton } from './ui/skeleton';

export function AiSuggestions() {
  const { items, addToCart } = useCart();
  const [suggestions, setSuggestions] = useState<SuggestAddonsOutput | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (items.length > 0) {
      const fetchSuggestions = async () => {
        setLoading(true);
        try {
          const cartItems = items.map(item => ({ name: item.name, quantity: item.quantity }));
          const result = await suggestAddons({ cartItems });
          setSuggestions(result);
        } catch (error) {
          console.error('Error fetching AI suggestions:', error);
          setSuggestions(null);
        } finally {
          setLoading(false);
        }
      };
      
      const debounce = setTimeout(fetchSuggestions, 1000);
      return () => clearTimeout(debounce);
    } else {
      setSuggestions(null);
    }
  }, [items]);

  const handleAddSuggestion = (name: string) => {
    const productToAdd = allProducts.find(p => p.name.toLowerCase() === name.toLowerCase());
    if (productToAdd) {
      addToCart(productToAdd);
    }
  };

  if (loading) {
    return (
      <div className="space-y-2 rounded-lg bg-accent/50 p-3">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-4/5" />
      </div>
    );
  }

  if (!suggestions || suggestions.suggestions.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3 rounded-lg bg-accent/30 p-3">
      <div className="flex items-center gap-2 text-sm font-semibold text-accent-foreground/80">
        <Lightbulb className="h-4 w-4 text-amber-500" />
        <span>Suggestions</span>
      </div>
      <div className="space-y-2">
        {suggestions.suggestions.map((suggestion, index) => (
          <div key={index} className="flex items-start justify-between gap-2">
            <div>
              <p className="font-semibold text-sm">{suggestion.name}</p>
              <p className="text-xs text-muted-foreground">{suggestion.reason}</p>
            </div>
            <Button
              size="icon"
              variant="ghost"
              className="h-7 w-7 shrink-0 text-primary"
              onClick={() => handleAddSuggestion(suggestion.name)}
              aria-label={`Add ${suggestion.name}`}
            >
              <PlusCircle className="h-5 w-5" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
