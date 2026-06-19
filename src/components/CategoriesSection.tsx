'use client';

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  _count: { products: number };
}

interface CategoriesSectionProps {
  categories: Category[];
}

export default function CategoriesSection({ categories }: CategoriesSectionProps) {
  return (
    <section id="categories" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-widest">Collections</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
            Browse by Category
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-lg">
            Explore our carefully curated categories to find the perfect piece for your space
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <Card
                className="group cursor-pointer overflow-hidden border-2 hover:border-primary/30 transition-all duration-300"
                onClick={() =>
                  document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                <CardContent className="p-0 relative">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                      <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                        {category.name}
                      </h3>
                      <p className="text-white/80 text-sm sm:text-base mb-4 max-w-sm">
                        {category.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-white/60 text-sm">
                          {category._count.products} products
                        </span>
                        <span className="flex items-center text-white text-sm font-medium group-hover:gap-3 gap-2 transition-all">
                          View All
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
