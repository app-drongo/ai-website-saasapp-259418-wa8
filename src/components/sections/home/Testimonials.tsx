'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Star, Quote } from 'lucide-react';
import { useState, useEffect } from 'react';
import Image from 'next/image';

const DEFAULT_TESTIMONIALS = {
  title: 'Trusted by Industry Leaders',
  subtitle:
    'See how teams worldwide streamline their workflows and boost productivity with our intelligent solutions',
  testimonials: [
    {
      id: '1',
      quote:
        "This platform transformed how our team collaborates. We've seen a 40% increase in project delivery speed and our workflows are seamless.",
      author: 'Sarah Chen',
      role: 'VP of Engineering',
      company: 'TechFlow Solutions',
      avatar:
        'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      rating: 5,
      featured: true,
    },
    {
      id: '2',
      quote:
        'The intelligent automation features eliminated our biggest bottlenecks. Our team can now focus on strategic work instead of repetitive tasks.',
      author: 'Marcus Rodriguez',
      role: 'Operations Director',
      company: 'ScaleUp Dynamics',
      avatar:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      rating: 5,
      featured: false,
    },
    {
      id: '3',
      quote:
        'Scalable, reliable, and intuitive. This solution grows with our business needs and empowers our entire organization to achieve better results.',
      author: 'Emily Watson',
      role: 'Chief Technology Officer',
      company: 'InnovateCorp',
      avatar:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      rating: 5,
      featured: false,
    },
  ],
  stats: [
    { label: 'Customer Satisfaction', value: '98%' },
    { label: 'Average Rating', value: '4.9/5' },
    { label: 'Enterprise Clients', value: '500+' },
  ],
} as const;

type TestimonialsProps = Partial<typeof DEFAULT_TESTIMONIALS>;

export default function Testimonials(props: TestimonialsProps) {
  const config = { ...DEFAULT_TESTIMONIALS, ...props };
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial(prev => (prev + 1) % config.testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [config.testimonials.length]);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'fill-primary text-primary' : 'text-muted-foreground'}`}
      />
    ));
  };

  return (
    <section id="testimonials" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16">
          {config.stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
                <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
              </div>
              <div className="text-muted-foreground">
                <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Testimonial */}
        <div className="mb-16">
          <Card className="bg-card text-card-foreground border-border max-w-4xl mx-auto">
            <CardContent className="p-8 sm:p-12">
              <div className="flex flex-col items-center text-center">
                <Quote className="w-12 h-12 text-primary mb-6" />
                <blockquote className="text-xl sm:text-2xl font-medium mb-8 leading-relaxed">
                  <span data-editable={`testimonials[${activeTestimonial}].quote`}>
                    "{config.testimonials[activeTestimonial].quote}"
                  </span>
                </blockquote>
                <div className="flex items-center gap-4">
                  <Avatar className="w-16 h-16">
                    <Image
                      src={config.testimonials[activeTestimonial].avatar}
                      alt={config.testimonials[activeTestimonial].author}
                      width={64}
                      height={64}
                      className="rounded-full object-cover"
                      data-editable-src={`testimonials[${activeTestimonial}].avatar`}
                    />
                  </Avatar>
                  <div className="text-left">
                    <div className="font-semibold text-lg">
                      <span data-editable={`testimonials[${activeTestimonial}].author`}>
                        {config.testimonials[activeTestimonial].author}
                      </span>
                    </div>
                    <div className="text-muted-foreground">
                      <span data-editable={`testimonials[${activeTestimonial}].role`}>
                        {config.testimonials[activeTestimonial].role}
                      </span>
                    </div>
                    <div className="text-sm text-primary font-medium">
                      <span data-editable={`testimonials[${activeTestimonial}].company`}>
                        {config.testimonials[activeTestimonial].company}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-1 mt-4">
                  {renderStars(config.testimonials[activeTestimonial].rating)}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* All Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {config.testimonials.map((testimonial, idx) => (
            <Card
              key={testimonial.id}
              className={`bg-card text-card-foreground border-border transition-all duration-300 hover:shadow-lg cursor-pointer ${
                idx === activeTestimonial ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => setActiveTestimonial(idx)}
            >
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">{renderStars(testimonial.rating)}</div>
                <blockquote className="text-muted-foreground mb-6 line-clamp-4">
                  <span data-editable={`testimonials[${idx}].quote`}>"{testimonial.quote}"</span>
                </blockquote>
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.author}
                      width={48}
                      height={48}
                      className="rounded-full object-cover"
                      data-editable-src={`testimonials[${idx}].avatar`}
                    />
                  </Avatar>
                  <div>
                    <div className="font-semibold">
                      <span data-editable={`testimonials[${idx}].author`}>
                        {testimonial.author}
                      </span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <span data-editable={`testimonials[${idx}].role`}>{testimonial.role}</span>
                    </div>
                    <div className="text-sm text-primary font-medium">
                      <span data-editable={`testimonials[${idx}].company`}>
                        {testimonial.company}
                      </span>
                    </div>
                  </div>
                </div>
                {testimonial.featured && (
                  <Badge className="mt-4 bg-primary text-primary-foreground">Featured</Badge>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Testimonial Navigation Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {config.testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTestimonial(idx)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                idx === activeTestimonial ? 'bg-primary' : 'bg-muted hover:bg-muted-foreground'
              }`}
              aria-label={`View testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
