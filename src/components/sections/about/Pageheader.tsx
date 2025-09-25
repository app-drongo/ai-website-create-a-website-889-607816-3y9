'use client';

import { ChevronRight, Home, Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Pageheader() {
  const handleFilterClick = () => {
    console.log('Opening invoice filters');
  };

  const handleSearchClick = () => {
    console.log('Opening invoice search');
  };

  return (
    <section className="bg-background border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8 sm:py-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link
              href="/"
              className="hover:text-foreground transition-colors flex items-center gap-1"
            >
              <Home className="size-4" />
              <span>Dashboard</span>
            </Link>
            <ChevronRight className="size-4" />
            <Link href="/invoices" className="hover:text-foreground transition-colors">
              Invoices
            </Link>
            <ChevronRight className="size-4" />
            <span className="text-foreground font-medium">About InvoiceFlow</span>
          </nav>

          {/* Title and Description */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
                About InvoiceFlow
              </h1>
              <p className="text-lg text-muted-foreground">
                Streamline your billing process with our intelligent invoicing platform. Built for
                modern businesses who need fast, accurate, and professional invoice management.
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <Button variant="outline" className="gap-2" onClick={handleFilterClick}>
                <Filter className="size-4" />
                Filter Features
              </Button>
              <Button className="gap-2 bg-primary hover:bg-primary/90" onClick={handleSearchClick}>
                <Search className="size-4" />
                Explore Platform
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="flex flex-wrap gap-4 mt-6 pt-6 border-t">
            <div className="flex items-center gap-2">
              <div className="size-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">50,000+</span> Invoices Generated
              </span>
            </div>
            <div className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">99.9%</span> Uptime guaranteed
            </div>
            <div className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">4.9★</span> Customer satisfaction
            </div>
            <div className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">24/7</span> Support available
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
