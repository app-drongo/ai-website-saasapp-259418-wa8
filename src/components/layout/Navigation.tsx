'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Menu, X, ChevronDown, Zap } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_NAVIGATION = {
  brandName: 'TechFlow',
  brandIcon: 'zap',
  navItems: [
    { label: 'Product', href: '/product', hasDropdown: true },
    { label: 'Solutions', href: '/solutions', hasDropdown: true },
    { label: 'Pricing', href: '/pricing', hasDropdown: false },
    { label: 'Resources', href: '/resources', hasDropdown: true },
  ],
  ctaText: 'Start Free Trial',
  ctaHref: '/signup',
  loginText: 'Sign In',
  loginHref: '/login',
  badgeText: 'New',
  badgeFeature: 'AI Assistant',
} as const;

type NavigationProps = Partial<typeof DEFAULT_NAVIGATION>;

export default function Navigation(props: NavigationProps) {
  const config = { ...DEFAULT_NAVIGATION, ...props };
  const navigate = useSmartNavigation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsMobileMenuOpen(false);
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
    setIsMobileMenuOpen(false);
  };

  const handleLoginClick = () => {
    navigate(config.loginHref);
    setIsMobileMenuOpen(false);
  };

  return (
    <section
      id="navigation"
      className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border sticky top-0 z-50"
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <div className="flex items-center space-x-2">
            <div className="bg-primary text-primary-foreground p-2 rounded-lg">
              <Zap className="h-5 w-5" />
            </div>
            <span
              className="text-xl font-bold text-foreground cursor-pointer hover:text-primary transition-colors"
              onClick={() => navigate('/')}
              data-editable="brandName"
            >
              {config.brandName}
            </span>
            <Badge variant="secondary" className="hidden sm:inline-flex">
              <span data-editable="badgeText">{config.badgeText}</span>
              <span className="ml-1" data-editable="badgeFeature">
                {config.badgeFeature}
              </span>
            </Badge>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {config.navItems.map((item, idx) => (
              <div key={idx} className="relative group">
                <button
                  onClick={() => handleNavClick(item.href)}
                  className="flex items-center space-x-1 text-muted-foreground hover:text-foreground transition-colors py-2"
                  data-editable-href={`navItems[${idx}].href`}
                  data-href={item.href}
                >
                  <span data-editable={`navItems[${idx}].label`}>{item.label}</span>
                  {item.hasDropdown && <ChevronDown className="h-4 w-4" />}
                </button>
                {item.hasDropdown && (
                  <div className="absolute top-full left-0 w-48 bg-popover text-popover-foreground border border-border rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 mt-1">
                    <div className="p-2">
                      <div className="text-sm text-muted-foreground p-2">Coming soon...</div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant="ghost"
              onClick={handleLoginClick}
              data-editable-href="loginHref"
              data-href={config.loginHref}
            >
              <span data-editable="loginText">{config.loginText}</span>
            </Button>
            <Button
              onClick={handleCTAClick}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-background text-foreground">
              <div className="flex flex-col space-y-6 mt-6">
                {/* Mobile Brand */}
                <div className="flex items-center space-x-2 pb-4 border-b border-border">
                  <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                    <Zap className="h-5 w-5" />
                  </div>
                  <span className="text-xl font-bold" data-editable="brandName">
                    {config.brandName}
                  </span>
                </div>

                {/* Mobile Navigation */}
                <div className="flex flex-col space-y-4">
                  {config.navItems.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleNavClick(item.href)}
                      className="flex items-center justify-between text-left text-foreground hover:text-primary transition-colors py-2"
                      data-editable-href={`navItems[${idx}].href`}
                      data-href={item.href}
                    >
                      <span data-editable={`navItems[${idx}].label`}>{item.label}</span>
                      {item.hasDropdown && <ChevronDown className="h-4 w-4" />}
                    </button>
                  ))}
                </div>

                {/* Mobile Actions */}
                <div className="flex flex-col space-y-3 pt-4 border-t border-border">
                  <Button
                    variant="outline"
                    onClick={handleLoginClick}
                    className="w-full"
                    data-editable-href="loginHref"
                    data-href={config.loginHref}
                  >
                    <span data-editable="loginText">{config.loginText}</span>
                  </Button>
                  <Button
                    onClick={handleCTAClick}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    data-editable-href="ctaHref"
                    data-href={config.ctaHref}
                  >
                    <span data-editable="ctaText">{config.ctaText}</span>
                  </Button>
                </div>

                {/* Mobile Badge */}
                <div className="pt-4">
                  <Badge variant="secondary" className="w-fit">
                    <span data-editable="badgeText">{config.badgeText}</span>
                    <span className="ml-1" data-editable="badgeFeature">
                      {config.badgeFeature}
                    </span>
                  </Badge>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </section>
  );
}
