import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

type ProductSearchProps = React.InputHTMLAttributes<HTMLInputElement>;

export function ProductSearch(props: ProductSearchProps) {
  return (
    <div className="relative mb-6">
      <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="search"
        placeholder="Search for products..."
        className="w-full rounded-full bg-card py-6 pl-12 pr-4 text-base shadow-sm"
        {...props}
      />
    </div>
  );
}
