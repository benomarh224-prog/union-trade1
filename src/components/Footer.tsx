'use client';

import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Mail, ArrowUp } from 'lucide-react';

const footerLinks = {
  Products: [
    { label: 'Dining Tables', href: '#products' },
    { label: 'Coffee Tables', href: '#products' },
    { label: 'Bedside Tables', href: '#products' },
    { label: 'Interior Doors', href: '#products' },
    { label: 'Entry Doors', href: '#products' },
    { label: 'Sliding Doors', href: '#products' },
  ],
  Company: [
    { label: 'About Us', href: '#about' },
    { label: 'Our Craft', href: '#about' },
    { label: 'Sustainability', href: '#about' },
    { label: 'Careers', href: '#contact' },
    { label: 'Press', href: '#contact' },
  ],
  Support: [
    { label: 'Contact Us', href: '#contact' },
    { label: 'FAQs', href: '#contact' },
    { label: 'Shipping', href: '#about' },
    { label: 'Returns', href: '#about' },
    { label: 'Warranty', href: '#about' },
  ],
};

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter */}
        <div className="py-12 border-b border-primary-foreground/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold">Stay Updated</h3>
              <p className="text-primary-foreground/70 text-sm mt-1">
                Subscribe to our newsletter for the latest products and offers
              </p>
            </div>
            <div className="flex w-full sm:w-auto gap-2">
              <Input
                placeholder="Enter your email"
                type="email"
                className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 max-w-xs"
              />
              <Button variant="secondary" size="default">
                <Mail className="h-4 w-4 mr-2" />
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Links */}
        <div className="py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary-foreground rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold">U</span>
              </div>
              <span className="text-lg font-bold">Unriel Trade</span>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Premium handcrafted tables and doors for the modern home. Quality that lasts generations.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => handleLinkClick(link.href)}
                      className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="bg-primary-foreground/10" />

        {/* Bottom */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} Unriel Trade. All rights reserved.
          </p>
          <Button
            variant="ghost"
            size="icon"
            className="text-primary-foreground/60 hover:text-primary-foreground hover:bg-primary-foreground/10"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </footer>
  );
}
