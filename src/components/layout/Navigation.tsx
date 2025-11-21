'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { Menu, X, MapPin } from 'lucide-react';

export default function Navigation() {
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const navigationItems = [
    { label: 'Accueil', route: '#hero' },
    { label: 'Destinations', route: '#destinations' },
  ];

  const handleNavClick = (route: string) => {
    navigate(route);
    setIsOpen(false);
  };

  return (
    <section
      id="navigation"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    >
      <nav
        className={`
        transition-all duration-300 backdrop-blur-md border-b
        ${
          isScrolled
            ? 'bg-background/95 border-border shadow-lg'
            : 'bg-background/80 border-transparent'
        }
      `}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div
              className="flex items-center space-x-2 cursor-pointer group"
              onClick={() => handleNavClick('#hero')}
            >
              <div className="relative">
                <MapPin className="h-8 w-8 text-primary transition-transform duration-300 group-hover:scale-110" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span
                  data-editable="brandName"
                  className="text-xl font-bold text-foreground tracking-tight"
                >
                  Voyages Elite
                </span>
                <span
                  data-editable="brandTagline"
                  className="text-xs text-muted-foreground -mt-1 hidden sm:block"
                >
                  Découvrez le monde
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navigationItems.map((item, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  onClick={() => handleNavClick(item.route)}
                  className="
                    relative px-6 py-2 text-foreground hover:text-primary
                    hover:bg-accent/50 transition-all duration-300
                    font-medium tracking-wide
                    before:absolute before:bottom-0 before:left-1/2 before:w-0 
                    before:h-0.5 before:bg-primary before:transition-all before:duration-300
                    before:-translate-x-1/2 hover:before:w-3/4
                  "
                >
                  <span data-editable={`nav${index + 1}`}>{item.label}</span>
                </Button>
              ))}

              {/* CTA Button */}
              <Button
                onClick={() => handleNavClick('#destinations')}
                className="
                  ml-4 bg-primary text-primary-foreground hover:bg-primary/90
                  px-6 py-2 rounded-full font-medium shadow-lg
                  hover:shadow-xl transition-all duration-300
                  hover:scale-105 active:scale-95
                "
              >
                <span data-editable="ctaText">Réserver</span>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden relative z-50 hover:bg-accent/50"
              aria-label="Toggle menu"
            >
              <div className="relative w-6 h-6">
                <Menu
                  className={`
                    absolute inset-0 h-6 w-6 transition-all duration-300
                    ${isOpen ? 'opacity-0 rotate-180' : 'opacity-100 rotate-0'}
                  `}
                />
                <X
                  className={`
                    absolute inset-0 h-6 w-6 transition-all duration-300
                    ${isOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-180'}
                  `}
                />
              </div>
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`
          md:hidden absolute top-full left-0 right-0 
          bg-background/95 backdrop-blur-md border-b border-border
          transition-all duration-300 ease-in-out
          ${isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible'}
        `}
        >
          <div className="px-4 py-6 space-y-4">
            {navigationItems.map((item, index) => (
              <Button
                key={index}
                variant="ghost"
                onClick={() => handleNavClick(item.route)}
                className="
                  w-full justify-start text-left px-4 py-3 text-lg
                  hover:bg-accent/50 hover:text-primary
                  transition-all duration-300 rounded-lg
                "
              >
                <span data-editable={`mobileNav${index + 1}`}>{item.label}</span>
              </Button>
            ))}

            <div className="pt-4 border-t border-border">
              <Button
                onClick={() => handleNavClick('#destinations')}
                className="
                  w-full bg-primary text-primary-foreground hover:bg-primary/90
                  py-3 rounded-lg font-medium shadow-lg
                  hover:shadow-xl transition-all duration-300
                "
              >
                <span data-editable="mobileCta">Réserver maintenant</span>
              </Button>
            </div>
          </div>
        </div>
      </nav>
    </section>
  );
}
