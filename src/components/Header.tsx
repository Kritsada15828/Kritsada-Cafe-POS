import { Coffee } from 'lucide-react';
import { UserNav } from './UserNav';

export function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-card px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-2">
        <Coffee className="h-6 w-6 text-primary" />
        <h1 className="font-headline text-xl font-bold">CafeZen POS</h1>
      </div>
      <UserNav />
    </header>
  );
}
