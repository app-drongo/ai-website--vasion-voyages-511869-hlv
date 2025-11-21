'use client';

import React from 'react';
import { Separator } from '@/components/ui/separator';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { MapPin, Mail, Phone, Globe } from 'lucide-react';

interface FooterData {
  company: Array<{ label: string; route: string }>;
  legal: Array<{ label: string; route: string }>;
  social: Array<{ label: string; route: string; icon: string }>;
}

interface FooterProps {
  footerData?: FooterData;
}

export default function Footer({ footerData }: FooterProps) {
  const navigate = useSmartNavigation();

  // Default data structure matching the requirements
  const defaultFooterData: FooterData = {
    company: [
      { label: 'À propos', route: '#about' },
      { label: 'Contact', route: '#contact' },
    ],
    legal: [
      { label: 'Mentions légales', route: '/legal' },
      { label: 'Politique de confidentialité', route: '/privacy' },
    ],
    social: [
      { label: 'Facebook', route: 'https://facebook.com', icon: 'facebook' },
      { label: 'Instagram', route: 'https://instagram.com', icon: 'instagram' },
      { label: 'Twitter', route: 'https://twitter.com', icon: 'twitter' },
    ],
  };

  const data = footerData || defaultFooterData;

  const getSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'facebook':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
        );
      case 'instagram':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.435-3.396-1.154-.948-.719-1.422-1.706-1.422-2.961 0-1.255.474-2.242 1.422-2.961.948-.719 2.099-1.154 3.396-1.154 1.297 0 2.448.435 3.396 1.154.948.719 1.422 1.706 1.422 2.961 0 1.255-.474 2.242-1.422 2.961-.948.719-2.099 1.154-3.396 1.154zm7.718-9.919h-2.791c-.163-.675-.489-1.266-.978-1.772-.489-.506-1.103-.759-1.842-.759-.739 0-1.353.253-1.842.759-.489.506-.815 1.097-.978 1.772H5.945c-.326 0-.587.261-.587.587v7.718c0 .326.261.587.587.587h10.222c.326 0 .587-.261.587-.587V7.656c0-.326-.261-.587-.587-.587z" />
          </svg>
        );
      case 'twitter':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
          </svg>
        );
      default:
        return <Globe className="w-5 h-5" />;
    }
  };

  return (
    <section id="footer" className="bg-card text-card-foreground border-t border-border">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative">
                <MapPin className="w-8 h-8 text-primary animate-pulse" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full animate-ping" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">
                <span data-editable="brandName">Voyage Elite</span>
              </h3>
            </div>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-md">
              <span data-editable="brandDescription">
                Découvrez le monde avec notre agence de voyage premium. Des expériences uniques et
                inoubliables vous attendent.
              </span>
            </p>

            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
                <Mail className="w-5 h-5 text-primary" />
                <span data-editable="email">contact@voyage-elite.com</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
                <Phone className="w-5 h-5 text-primary" />
                <span data-editable="phone">+33 1 23 45 67 89</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-6">
              <span data-editable="companyTitle">Entreprise</span>
            </h4>
            <ul className="space-y-4">
              {data.company.map((item, index) => (
                <li key={index}>
                  <button
                    onClick={() => navigate(item.route)}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 hover:translate-x-1 transform inline-block"
                  >
                    <span data-editable={`companyLink${index}`}>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-6">
              <span data-editable="legalTitle">Légal</span>
            </h4>
            <ul className="space-y-4">
              {data.legal.map((item, index) => (
                <li key={index}>
                  <button
                    onClick={() => navigate(item.route)}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 hover:translate-x-1 transform inline-block"
                  >
                    <span data-editable={`legalLink${index}`}>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Media Section */}
        <div className="mt-16">
          <Separator className="mb-8" />
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
            {/* Social Links */}
            <div className="flex items-center gap-6">
              <span className="text-muted-foreground font-medium">
                <span data-editable="followUs">Suivez-nous</span>
              </span>
              <div className="flex gap-4">
                {data.social.map((social, index) => (
                  <button
                    key={index}
                    onClick={() => navigate(social.route)}
                    className="w-10 h-10 rounded-full bg-muted hover:bg-primary text-muted-foreground hover:text-primary-foreground transition-all duration-300 flex items-center justify-center hover:scale-110 transform"
                    aria-label={social.label}
                  >
                    {getSocialIcon(social.icon)}
                  </button>
                ))}
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="flex items-center gap-3">
              <span className="text-muted-foreground text-sm">
                <span data-editable="newsletterText">Restez informé de nos offres</span>
              </span>
              <button
                onClick={() => navigate('#newsletter')}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
              >
                <span data-editable="subscribeButton">S'abonner</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-muted/30 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>
              <span data-editable="copyright">© 2024 Voyage Elite. Tous droits réservés.</span>
            </p>
            <p className="flex items-center gap-2">
              <span data-editable="madeWith">Créé avec</span>
              <span className="text-red-500 animate-pulse">♥</span>
              <span data-editable="location">en France</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
