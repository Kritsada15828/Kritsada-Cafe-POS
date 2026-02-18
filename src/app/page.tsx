'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

import type { Product } from '@/lib/types';
import { products as allProducts } from '@/lib/mock-data';
import { useAuth } from '@/contexts/AuthContext';

import { Header } from '@/components/Header';
import { ProductSearch } from '@/components/ProductSearch';
import { ProductGrid } from '@/components/ProductGrid';
import { Cart } from '@/components/Cart';
import { MobileCart } from '@/components/MobileCart';
import { Skeleton } from '@/components/ui/skeleton';

export default function POSPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!loading && !user && isClient) {
      router.push('/login');
    }
  }, [user, loading, router, isClient]);
  
  useEffect(() => {
    // Simulate fetching products
    setProducts(allProducts);
  }, []);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading || !user) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Skeleton className="h-12 w-12 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-[250px]" />
            <Skeleton className="h-4 w-[200px]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col bg-background font-body">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-full">
            <div className="mb-6">
              <h1 className="font-headline text-2xl font-semibold">Welcome, {user.name}!</h1>
              <p className="text-muted-foreground">Start a new order</p>
            </div>
            <ProductSearch
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <ProductGrid products={filteredProducts} />
          </div>
        </main>
        <aside className="hidden w-96 flex-col border-l bg-card p-4 shadow-sm md:flex lg:w-[400px]">
          <Cart />
        </aside>
      </div>
      <MobileCart />
    </div>
  );
}
