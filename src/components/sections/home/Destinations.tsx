'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Star, Calendar, Users, ArrowRight, Filter } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  rating: number;
  reviews: number;
  price: number;
  duration: string;
  category: 'adventure' | 'culture' | 'relaxation' | 'luxury';
  description: string;
  highlights: string[];
}

const destinations: Destination[] = [
  {
    id: '1',
    name: 'Santorini',
    country: 'Grèce',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&h=600&fit=crop',
    rating: 4.9,
    reviews: 2847,
    price: 1299,
    duration: '7 jours',
    category: 'luxury',
    description: "Découvrez les couchers de soleil magiques et l'architecture cycladic unique",
    highlights: ["Couchers de soleil d'Oia", 'Villages blancs', 'Plages volcaniques'],
  },
  {
    id: '2',
    name: 'Kyoto',
    country: 'Japon',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&h=600&fit=crop',
    rating: 4.8,
    reviews: 1923,
    price: 1899,
    duration: '10 jours',
    category: 'culture',
    description: 'Immergez-vous dans la culture traditionnelle japonaise',
    highlights: ['Temples zen', 'Geishas', 'Jardins japonais'],
  },
  {
    id: '3',
    name: 'Maldives',
    country: 'Maldives',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    rating: 4.9,
    reviews: 3156,
    price: 2499,
    duration: '5 jours',
    category: 'relaxation',
    description: 'Paradis tropical avec eaux cristallines et plages de sable blanc',
    highlights: ['Bungalows sur pilotis', 'Snorkeling', 'Spa de luxe'],
  },
  {
    id: '4',
    name: 'Patagonie',
    country: 'Argentine',
    image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&h=600&fit=crop',
    rating: 4.7,
    reviews: 1456,
    price: 1799,
    duration: '12 jours',
    category: 'adventure',
    description: 'Aventure épique dans les paysages sauvages de Patagonie',
    highlights: ['Glaciers', 'Trekking', 'Faune sauvage'],
  },
  {
    id: '5',
    name: 'Bali',
    country: 'Indonésie',
    image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=800&h=600&fit=crop',
    rating: 4.6,
    reviews: 2234,
    price: 999,
    duration: '8 jours',
    category: 'culture',
    description: 'Île des dieux avec temples, rizières et plages paradisiaques',
    highlights: ['Temples hindous', 'Rizières en terrasses', 'Yoga retreats'],
  },
  {
    id: '6',
    name: 'Islande',
    country: 'Islande',
    image: 'https://images.unsplash.com/photo-1539066834862-2e0c1ced3a1c?w=800&h=600&fit=crop',
    rating: 4.8,
    reviews: 1789,
    price: 1599,
    duration: '9 jours',
    category: 'adventure',
    description: 'Terre de feu et de glace aux paysages extraordinaires',
    highlights: ['Aurores boréales', 'Geysers', 'Cascades'],
  },
];

const categories = [
  { id: 'all', label: 'Toutes', icon: Filter },
  { id: 'luxury', label: 'Luxe', icon: Star },
  { id: 'culture', label: 'Culture', icon: MapPin },
  { id: 'relaxation', label: 'Détente', icon: Calendar },
  { id: 'adventure', label: 'Aventure', icon: Users },
];

export default function Destinations() {
  const navigate = useSmartNavigation();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [filteredDestinations, setFilteredDestinations] = useState<Destination[]>(destinations);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    if (selectedCategory === 'all') {
      setFilteredDestinations(destinations);
    } else {
      setFilteredDestinations(destinations.filter(dest => dest.category === selectedCategory));
    }
  }, [selectedCategory]);

  const handleBooking = (destinationId: string) => {
    // In a real app, this would navigate to booking page
    console.log(`Booking destination: ${destinationId}`);
  };

  return (
    <section id="destinations" className="bg-background py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            <span data-editable="title">Destinations</span>{' '}
            <span className="text-primary">
              <span data-editable="titleAccent">Extraordinaires</span>
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">
              Découvrez des destinations uniques soigneusement sélectionnées pour créer des
              souvenirs inoubliables
            </span>
          </p>
        </div>

        {/* Category Filter */}
        <div
          className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          {categories.map(category => {
            const IconComponent = category.icon;
            return (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category.id)}
                className={`
                  flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300
                  ${
                    selectedCategory === category.id
                      ? 'bg-primary text-primary-foreground shadow-lg scale-105'
                      : 'bg-card text-card-foreground hover:bg-accent hover:text-accent-foreground hover:scale-105'
                  }
                `}
              >
                <IconComponent className="w-4 h-4" />
                {category.label}
              </Button>
            );
          })}
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map((destination, index) => (
            <Card
              key={destination.id}
              className={`
                group overflow-hidden border-border bg-card hover:shadow-2xl 
                transition-all duration-700 hover:scale-105 hover:-translate-y-2
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
              `}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 right-4">
                  <div className="bg-card/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium text-card-foreground">
                      {destination.rating}
                    </span>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                  <div className="flex items-center gap-2 text-white">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm font-medium">{destination.country}</span>
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-2xl font-bold text-card-foreground group-hover:text-primary transition-colors duration-300">
                    <span data-editable={`destination-${destination.id}-name`}>
                      {destination.name}
                    </span>
                  </h3>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">
                      <span data-editable={`destination-${destination.id}-price`}>
                        €{destination.price}
                      </span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <span data-editable={`destination-${destination.id}-duration`}>
                        {destination.duration}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-muted-foreground mb-4 leading-relaxed">
                  <span data-editable={`destination-${destination.id}-description`}>
                    {destination.description}
                  </span>
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {destination.highlights.map((highlight, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm"
                    >
                      <span data-editable={`destination-${destination.id}-highlight-${idx}`}>
                        {highlight}
                      </span>
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span data-editable={`destination-${destination.id}-reviews`}>
                      {destination.reviews} avis
                    </span>
                  </div>

                  <Button
                    onClick={() => handleBooking(destination.id)}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 group/btn"
                  >
                    <span data-editable="bookButton">Réserver</span>
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div
          className={`text-center mt-20 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="bg-card border border-border rounded-3xl p-12 shadow-lg">
            <h3 className="text-3xl font-bold text-card-foreground mb-4">
              <span data-editable="ctaTitle">Besoin d'aide pour choisir ?</span>
            </h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              <span data-editable="ctaDescription">
                Nos experts voyage sont là pour vous conseiller et créer un itinéraire sur mesure
                selon vos envies
              </span>
            </p>
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg rounded-full group"
            >
              <span data-editable="ctaButton">Contactez nos experts</span>
              <ArrowRight className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
