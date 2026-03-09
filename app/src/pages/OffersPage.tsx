import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { 
  MapPin, 
  Star, 
  Clock, 
  Search,
  SlidersHorizontal,
  Heart,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Slider } from '@/components/ui/slider';

const allOffers = [
  {
    id: '1',
    title: 'Santorini Sunset Escape',
    location: 'Santorini, Greece',
    image: 'https://images.unsplash.com/photo-1613395877344-13d4c79e4284?w=800&q=80',
    originalPrice: 2499,
    discountedPrice: 1499,
    discount: 40,
    rating: 4.9,
    reviews: 2847,
    tags: ['Beach', 'Romance', 'Luxury'],
    validUntil: '3 days left',
    category: 'beach',
  },
  {
    id: '2',
    title: 'Tokyo Cherry Blossom Tour',
    location: 'Tokyo, Japan',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
    originalPrice: 3299,
    discountedPrice: 2199,
    discount: 33,
    rating: 4.8,
    reviews: 1956,
    tags: ['Culture', 'Adventure', 'Food'],
    validUntil: '5 days left',
    category: 'city',
  },
  {
    id: '3',
    title: 'Maldives Overwater Paradise',
    location: 'Malé Atoll, Maldives',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80',
    originalPrice: 5499,
    discountedPrice: 3899,
    discount: 29,
    rating: 5.0,
    reviews: 3421,
    tags: ['Luxury', 'Beach', 'Relaxation'],
    validUntil: '1 week left',
    category: 'beach',
  },
  {
    id: '4',
    title: 'Swiss Alps Ski Adventure',
    location: 'Zermatt, Switzerland',
    image: 'https://images.unsplash.com/photo-1551524559-8af4e6624178?w=800&q=80',
    originalPrice: 4200,
    discountedPrice: 2899,
    discount: 31,
    rating: 4.7,
    reviews: 1234,
    tags: ['Adventure', 'Snow', 'Luxury'],
    validUntil: '2 weeks left',
    category: 'adventure',
  },
  {
    id: '5',
    title: 'Bali Wellness Retreat',
    location: 'Ubud, Bali',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
    originalPrice: 1899,
    discountedPrice: 1299,
    discount: 32,
    rating: 4.8,
    reviews: 2156,
    tags: ['Wellness', 'Nature', 'Relaxation'],
    validUntil: '4 days left',
    category: 'wellness',
  },
  {
    id: '6',
    title: 'New York City Break',
    location: 'New York, USA',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80',
    originalPrice: 2599,
    discountedPrice: 1799,
    discount: 31,
    rating: 4.6,
    reviews: 3421,
    tags: ['City', 'Culture', 'Shopping'],
    validUntil: '6 days left',
    category: 'city',
  },
  {
    id: '7',
    title: 'Safari Adventure Kenya',
    location: 'Masai Mara, Kenya',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80',
    originalPrice: 5899,
    discountedPrice: 4299,
    discount: 27,
    rating: 4.9,
    reviews: 876,
    tags: ['Wildlife', 'Adventure', 'Luxury'],
    validUntil: '1 week left',
    category: 'adventure',
  },
  {
    id: '8',
    title: 'Amalfi Coast Romance',
    location: 'Positano, Italy',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800&q=80',
    originalPrice: 3299,
    discountedPrice: 2399,
    discount: 27,
    rating: 4.8,
    reviews: 1567,
    tags: ['Romance', 'Beach', 'Food'],
    validUntil: '5 days left',
    category: 'beach',
  },
  {
    id: '9',
    title: 'Iceland Northern Lights',
    location: 'Reykjavik, Iceland',
    image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=80',
    originalPrice: 3899,
    discountedPrice: 2799,
    discount: 28,
    rating: 4.7,
    reviews: 987,
    tags: ['Adventure', 'Nature', 'Northern Lights'],
    validUntil: '3 weeks left',
    category: 'adventure',
  },
];

const categories = [
  { id: 'all', label: 'All Deals' },
  { id: 'beach', label: 'Beach' },
  { id: 'city', label: 'City Breaks' },
  { id: 'adventure', label: 'Adventure' },
  { id: 'wellness', label: 'Wellness' },
  { id: 'luxury', label: 'Luxury' },
];

export function OffersPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true });
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState([0, 6000]);
  const [likedOffers, setLikedOffers] = useState<string[]>([]);

  const filteredOffers = allOffers.filter((offer) => {
    const matchesCategory = selectedCategory === 'all' || offer.category === selectedCategory;
    const matchesSearch = 
      offer.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      offer.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = offer.discountedPrice >= priceRange[0] && offer.discountedPrice <= priceRange[1];
    return matchesCategory && matchesSearch && matchesPrice;
  });

  const toggleLike = (id: string) => {
    setLikedOffers((prev) =>
      prev.includes(id) ? prev.filter((offerId) => offerId !== id) : [...prev, id]
    );
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-mesh pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <h1 className="text-4xl lg:text-6xl font-serif font-bold text-travora-slate mb-4">
            Exclusive <span className="text-travora-green">Travel Deals</span>
          </h1>
          <p className="text-lg text-travora-slate/70 max-w-2xl mx-auto">
            Discover handpicked offers with savings up to 40% on your dream destinations
          </p>
        </motion.div>

        {/* Search & Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-2xl p-4 mb-8"
        >
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-travora-slate/40" />
              <Input
                type="text"
                placeholder="Search destinations, deals..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 py-6 glass-input w-full"
              />
            </div>

            {/* Category Pills */}
            <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0 custom-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-3 rounded-xl whitespace-nowrap transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-travora-green text-white shadow-glow'
                      : 'glass-pill text-travora-slate hover:bg-white/70'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Filter Sheet */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="glass-card hover:bg-white/70">
                  <SlidersHorizontal className="w-4 h-4 mr-2" />
                  Filters
                </Button>
              </SheetTrigger>
              <SheetContent className="glass-card">
                <SheetHeader>
                  <SheetTitle className="text-travora-slate">Filter Deals</SheetTitle>
                </SheetHeader>
                <div className="mt-6 space-y-6">
                  <div>
                    <label className="text-sm font-medium text-travora-slate mb-3 block">
                      Price Range: ${priceRange[0]} - ${priceRange[1]}
                    </label>
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      max={6000}
                      step={100}
                      className="w-full"
                    />
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="text-sm text-travora-slate/60 mb-6"
        >
          Showing {filteredOffers.length} deals
        </motion.p>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          <AnimatePresence mode="popLayout">
            {filteredOffers.map((offer, index) => (
              <motion.div
                key={offer.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="break-inside-avoid"
              >
                <OfferCard
                  offer={offer}
                  isLiked={likedOffers.includes(offer.id)}
                  onToggleLike={() => toggleLike(offer.id)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredOffers.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-20 h-20 rounded-full bg-travora-slate/10 flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-travora-slate/40" />
            </div>
            <h3 className="text-xl font-semibold text-travora-slate mb-2">
              No deals found
            </h3>
            <p className="text-travora-slate/60">
              Try adjusting your filters or search query
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function OfferCard({ 
  offer, 
  isLiked, 
  onToggleLike 
}: { 
  offer: typeof allOffers[0]; 
  isLiked: boolean;
  onToggleLike: () => void;
}) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="glass-card rounded-2xl overflow-hidden group cursor-pointer"
    >
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={offer.image}
          alt={offer.title}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        
        <Badge className="absolute top-3 left-3 bg-red-500 text-white border-0">
          -{offer.discount}%
        </Badge>
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={(e) => {
            e.stopPropagation();
            onToggleLike();
          }}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
        >
          <Heart 
            className={`w-4 h-4 transition-colors ${isLiked ? 'fill-red-500 text-red-500' : 'text-white'}`}
          />
        </motion.button>

        <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white/80 text-xs">
          <Clock className="w-3 h-3" />
          <span>{offer.validUntil}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center gap-1 text-travora-slate/60 text-xs mb-2">
          <MapPin className="w-3 h-3" />
          <span>{offer.location}</span>
        </div>

        <h3 className="font-serif font-semibold text-travora-slate mb-2 group-hover:text-travora-green transition-colors">
          {offer.title}
        </h3>

        <div className="flex flex-wrap gap-1 mb-3">
          {offer.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-xs rounded-full bg-travora-green/10 text-travora-green"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-end justify-between">
          <div>
            <div className="flex items-center gap-1 mb-1">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span className="text-sm font-medium text-travora-slate">{offer.rating}</span>
              <span className="text-xs text-travora-slate/60">({offer.reviews})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-travora-green">
                ${offer.discountedPrice.toLocaleString()}
              </span>
              <span className="text-xs text-travora-slate/40 line-through">
                ${offer.originalPrice.toLocaleString()}
              </span>
            </div>
          </div>
          <Button size="sm" className="bg-travora-green hover:bg-travora-forest text-white">
            Book
            <ArrowRight className="w-3 h-3 ml-1" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

export default OffersPage;
