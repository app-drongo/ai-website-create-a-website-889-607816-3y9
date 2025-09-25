'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Target,
  Users,
  Award,
  Globe,
  ArrowRight,
  Quote,
  Star,
  TrendingUp,
  Heart,
  Lightbulb,
  Receipt,
  Clock,
  Shield,
} from 'lucide-react';

export default function About() {
  const handleReadStory = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewTeam = () => {
    const teamSection = document.querySelector('#team-section');
    teamSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const values = [
    {
      icon: Target,
      title: 'Automation First',
      description:
        'We believe businesses should focus on growth, not chasing payments. Our automated invoicing eliminates manual work and accelerates cash flow.',
    },
    {
      icon: Lightbulb,
      title: 'Smart Innovation',
      description:
        'We leverage AI and machine learning to predict payment patterns, optimize invoice timing, and reduce late payments by up to 40%.',
    },
    {
      icon: Heart,
      title: 'Customer Success',
      description:
        'Every feature we build is designed to help businesses get paid faster. Your financial success drives our product decisions.',
    },
    {
      icon: Shield,
      title: 'Security & Trust',
      description:
        'Bank-level encryption and compliance standards protect your financial data while building trust with your clients.',
    },
  ];

  const stats = [
    { value: '2021', label: 'Founded', icon: Award },
    { value: '50K+', label: 'Invoices Generated', icon: Receipt },
    { value: '99.9%', label: 'Payment Success', icon: TrendingUp },
    { value: '15hrs', label: 'Saved Monthly', icon: Clock },
  ];

  const team = [
    {
      name: 'Marcus Thompson',
      role: 'CEO & Co-Founder',
      image: 'MT',
      bio: 'Former CFO at FinTech Corp. 12+ years optimizing business cash flow and payment systems.',
    },
    {
      name: 'Lisa Chang',
      role: 'CTO & Co-Founder',
      image: 'LC',
      bio: 'Ex-Stripe engineer. Expert in payment processing and financial automation systems.',
    },
    {
      name: 'Roberto Silva',
      role: 'Head of Product',
      image: 'RS',
      bio: 'Former product lead at QuickBooks. Specialized in small business financial tools.',
    },
    {
      name: 'Amanda Foster',
      role: 'VP of Customer Success',
      image: 'AF',
      bio: '15+ years helping businesses optimize their billing and collection processes.',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            About InvoiceFlow
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Revolutionizing Business
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Payment Automation
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We're a dedicated team of financial technology experts and automation specialists on a
            mission to eliminate late payments and streamline cash flow for businesses worldwide.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Our Story</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Founded in 2021 by frustrated business owners tired of chasing payments, InvoiceFlow
                was born from a simple realization: businesses lose thousands of hours and revenue
                to manual invoicing.
              </p>
              <p>
                After experiencing the pain of late payments, complex billing cycles, and endless
                follow-ups, we knew there had to be an automated solution that actually worked for
                real businesses.
              </p>
              <p>
                Today, we've processed over 50,000 invoices with a 99.9% payment success rate,
                helping businesses save 15+ hours monthly while improving their cash flow by 40% on
                average.
              </p>
            </div>
            <Button onClick={handleReadStory} className="group">
              Explore Our Platform
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          <div className="relative">
            <Card className="border-border/50 overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-primary/20 via-background to-accent/20 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="size-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
                      <Quote className="size-8 text-primary" />
                    </div>
                    <blockquote className="text-lg font-medium max-w-sm">
                      "Every business deserves to get paid on time. We're here to make that a
                      reality."
                    </blockquote>
                    <cite className="text-sm text-muted-foreground">- Marcus Thompson, CEO</cite>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card
                key={index}
                className="text-center border-border/50 hover:border-primary/20 transition-colors"
              >
                <CardContent className="p-6">
                  <div className="size-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="size-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Our Values</h3>
            <p className="text-muted-foreground">
              The core principles that drive our mission to transform business payments and cash
              flow management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card
                  key={index}
                  className="border-border/50 hover:border-primary/20 transition-all duration-300 group"
                >
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="size-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold mb-3">{value.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Team */}
        <div id="team-section" className="text-center">
          <div className="max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Meet Our Team</h3>
            <p className="text-muted-foreground">
              Financial technology experts and automation specialists working together to solve
              business payment challenges.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {team.map((member, index) => (
              <Card
                key={index}
                className="border-border/50 hover:border-primary/20 transition-all duration-300 group"
              >
                <CardContent className="p-6 text-center">
                  <div className="size-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold text-xl">
                    {member.image}
                  </div>
                  <h4 className="font-semibold mb-1">{member.name}</h4>
                  <p className="text-sm text-primary mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center">
            <Button onClick={handleViewTeam} variant="outline" className="group">
              Join Our Team
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-20">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-5 text-primary fill-current" />
                ))}
              </div>
              <blockquote className="text-xl lg:text-2xl font-medium mb-6 max-w-3xl mx-auto">
                "InvoiceFlow transformed our cash flow completely. We went from chasing payments for
                weeks to getting paid in 3 days on average. It's been a game-changer for our
                business."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="size-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-secondary-foreground font-bold">
                  SM
                </div>
                <div className="text-left">
                  <div className="font-semibold">Sarah Mitchell</div>
                  <div className="text-sm text-muted-foreground">
                    Founder, Digital Marketing Pro
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
