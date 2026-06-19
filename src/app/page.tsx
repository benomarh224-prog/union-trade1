'use client';

import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import CategoriesSection from '@/components/CategoriesSection';
import ProductsSection from '@/components/ProductsSection';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import { Skeleton } from '@/components/ui/skeleton';

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  _count: { products: number };
}

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  categoryId: string;
  featured: boolean;
  material: string;
  dimensions: string;
  inStock: boolean;
  category: {
    id: string;
    name: string;
    slug: string;
  };
}

export default function Home() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [categoriesRes, productsRes] = await Promise.all([
          fetch('/api/categories'),
          fetch('/api/products'),
        ]);
        const categoriesData = await categoriesRes.json();
        const productsData = await productsRes.json();
        setCategories(categoriesData);
        setProducts(productsData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <HeroSection />

        {loading ? (
          <div className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <Skeleton className="h-6 w-24 mx-auto mb-3" />
                <Skeleton className="h-10 w-64 mx-auto" />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <Skeleton className="aspect-[4/3] rounded-2xl" />
                <Skeleton className="aspect-[4/3] rounded-2xl" />
              </div>
            </div>
          </div>
        ) : (
          <CategoriesSection categories={categories} />
        )}

        {loading ? (
          <div className="py-20 bg-muted/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <Skeleton className="h-6 w-16 mx-auto mb-3" />
                <Skeleton className="h-10 w-48 mx-auto" />
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i}>
                    <Skeleton className="aspect-square rounded-2xl" />
                    <Skeleton className="h-5 w-3/4 mt-4" />
                    <Skeleton className="h-4 w-1/2 mt-2" />
                    <Skeleton className="h-6 w-24 mt-3" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <ProductsSection products={products} categories={categories} />
        )}

        <AboutSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
