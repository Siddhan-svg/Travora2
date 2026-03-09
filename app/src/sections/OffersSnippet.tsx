import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { 
  MapPin, 
  Star, 
  Clock, 
  ArrowRight,
  TrendingUp,
  Flame,
  Zap,
  Heart
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const trendingDeals = [
  {
    id: '1',
    title: 'Santorini Sunset Escape',
    location: 'Santorini, Greece',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80',
    originalPrice: 2499,
    discountedPrice: 1499,
    discount: 40,
    rating: 4.9,
    reviews: 2847,
    tags: ['Beach', 'Romance', 'Luxury'],
    validUntil: '3 days left',
    badge: 'Hot Deal',
    badgeColor: 'bg-red-500',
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
    badge: 'Trending',
    badgeColor: 'bg-travora-green',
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
    badge: 'Premium',
    badgeColor: 'bg-purple-500',
  },
];

export function OffersSnippet() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const { setCurrentPage } = useStore();

  return (
    <section ref={containerRef} className="py-20 lg:py-32 bg-gradient-mesh">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12"
        >
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Flame className="w-5 h-5 text-orange-500" />
              <span className="text-sm font-medium text-orange-500">Trending Now</span>
            </div>
            <h2 className="text-3xl lg:text-5xl font-serif font-bold text-travora-slate mb-4">
              Current
              <span className="text-travora-green"> Hot Deals</span>
            </h2>
            <p className="text-lg text-travora-slate/70 max-w-xl">
              Exclusive offers handpicked by our AI based on your preferences and current trends
            </p>
          </div>
          <Button
            onClick={() => setCurrentPage('offers')}
            variant="outline"
            className="self-start lg:self-auto border-travora-green text-travora-green hover:bg-travora-green hover:text-white group"
          >
            View All Deals
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>

        {/* Deals Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {trendingDeals.map((deal, index) => (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <DealCard deal={deal} />
            </motion.div>
          ))}
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 glass-card rounded-2xl p-6 lg:p-8"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: TrendingUp, label: 'Active Deals', value: '2,847' },
              { icon: Zap, label: 'Flash Sales', value: '156' },
              { icon: Heart, label: 'Saved by Users', value: '45.2K' },
              { icon: Clock, label: 'Avg. Savings', value: '32%' },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-travora-green/10 flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-travora-green" />
                </div>
                <div>
                  <p className="text-2xl font-serif font-bold text-travora-slate">
                    {stat.value}
                  </p>
                  <p className="text-sm text-travora-slate/60">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function DealCard({ deal }: { deal: typeof trendingDeals[0] }) {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group relative glass-card rounded-3xl overflow-hidden cursor-pointer"
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <motion.img
          src={deal.image}
          alt={deal.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          <Badge className={`${deal.badgeColor} text-white border-0`}>
            {deal.badge}
          </Badge>
          <Badge className="bg-black/50 text-white border-0 backdrop-blur-sm">
            -{deal.discount}%
          </Badge>
        </div>

        {/* Like Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={(e) => {
            e.stopPropagation();
            setIsLiked(!isLiked);
          }}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
        >
          <Heart 
            className={`w-5 h-5 transition-colors ${isLiked ? 'fill-red-500 text-red-500' : 'text-white'}`} 
          />
        </motion.button>

        {/* Valid Until */}
        <div className="absolute bottom-4 left-4 flex items-center gap-1 text-white/80 text-sm">
          <Clock className="w-4 h-4" />
          <span>{deal.validUntil}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Location */}
        <div className="flex items-center gap-1 text-travora-slate/60 text-sm mb-2">
          <MapPin className="w-4 h-4" />
          <span>{deal.location}</span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-serif font-semibold text-travora-slate mb-3 group-hover:text-travora-green transition-colors">
          {deal.title}
        </h3>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {deal.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs rounded-full bg-travora-green/10 text-travora-green"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Rating & Price */}
        <div className="flex items-end justify-between">
          <div>
            <div className="flex items-center gap-1 mb-1">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="font-semibold text-travora-slate">{deal.rating}</span>
              <span className="text-sm text-travora-slate/60">({deal.reviews})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-travora-green">
                ${deal.discountedPrice.toLocaleString()}
              </span>
              <span className="text-sm text-travora-slate/40 line-through">
                ${deal.originalPrice.toLocaleString()}
              </span>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-travora-green text-white rounded-xl text-sm font-medium hover:bg-travora-forest transition-colors shadow-glow"
          >
            Book Now
          </motion.button>
        </div>
      </div>

      {/* Hover Glow Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-t from-travora-green/5 to-transparent" />
      </div>
    </motion.div>
  );
}

import { useState } from 'react';

export default OffersSnippet;
