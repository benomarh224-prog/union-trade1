'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Award, Leaf, Shield, Truck } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: 'Premium Quality',
    description: 'Every piece is crafted from the finest materials with meticulous attention to detail.',
  },
  {
    icon: Leaf,
    title: 'Sustainable',
    description: 'We source our wood responsibly and use eco-friendly practices throughout production.',
  },
  {
    icon: Shield,
    title: '10-Year Warranty',
    description: 'All our products come with a comprehensive 10-year warranty for your peace of mind.',
  },
  {
    icon: Truck,
    title: 'Free Delivery',
    description: 'Complimentary white-glove delivery and installation on all orders over $500.',
  },
];

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Interior Designer',
    content: 'The quality of their tables is unmatched. I\'ve been specifying Unriel Trade for all my client projects for the past 5 years.',
    rating: 5,
  },
  {
    name: 'James Robertson',
    role: 'Homeowner',
    content: 'Our oak dining table is the centerpiece of our home. The craftsmanship is extraordinary and the wood grain is absolutely beautiful.',
    rating: 5,
  },
  {
    name: 'Emily Chen',
    role: 'Restaurant Owner',
    content: 'We furnished our entire restaurant with Unriel Trade tables. They\'ve held up beautifully under heavy daily use for over 3 years.',
    rating: 5,
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* About */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <Image
                src="/images/about-showroom.png"
                alt="Our workshop"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <span className="bg-background/90 backdrop-blur-sm text-sm font-medium px-4 py-2 rounded-full">
                  Established 1998
                </span>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-medium text-primary uppercase tracking-widest">Our Story</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
              Crafting Timeless Furniture Since 1998
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
              What started as a small family workshop has grown into one of the most respected names in
              premium furniture. For over 25 years, our master craftsmen have been transforming the
              finest natural materials into extraordinary pieces of furniture.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Every table we make tells a story — of carefully selected timber, of hands that shape with
              precision, of a dedication to excellence that has been passed down through generations. We
              believe that furniture should not just fill a space, but elevate it.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-muted/50 rounded-xl p-4 text-center">
                <p className="text-2xl font-bold">25+</p>
                <p className="text-sm text-muted-foreground">Years of Craft</p>
              </div>
              <div className="bg-muted/50 rounded-xl p-4 text-center">
                <p className="text-2xl font-bold">100%</p>
                <p className="text-sm text-muted-foreground">Handcrafted</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-24"
        >
          <h3 className="text-center text-2xl sm:text-3xl font-bold mb-12">
            Why Choose Us
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center p-6 rounded-2xl border bg-card hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-semibold text-lg mb-2">{feature.title}</h4>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-12">
            <span className="text-sm font-medium text-primary uppercase tracking-widest">Testimonials</span>
            <h3 className="mt-3 text-3xl font-bold">What Our Customers Say</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-card border rounded-2xl p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <svg key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
