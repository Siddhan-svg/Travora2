import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  BookOpen, 
  Clock, 
  User, 
  ArrowRight,
  TrendingUp,
  Compass,
  Camera,
  Utensils,
  Building2,
  Mountain,
  Heart,
  Bookmark
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const categories = [
  { id: 'all', label: 'All Guides', icon: BookOpen },
  { id: 'destinations', label: 'Destinations', icon: Compass },
  { id: 'photography', label: 'Photography', icon: Camera },
  { id: 'food', label: 'Food & Dining', icon: Utensils },
  { id: 'city-guides', label: 'City Guides', icon: Building2 },
  { id: 'adventure', label: 'Adventure', icon: Mountain },
  { id: 'wellness', label: 'Wellness', icon: Heart },
];

const resources = [
  {
    id: '1',
    title: 'The Ultimate Guide to Santorini: Hidden Gems & Local Secrets',
    category: 'destinations',
    thumbnail: 'https://images.unsplash.com/photo-1613395877344-13d4c79e4284?w=600&q=80',
    readTime: '12 min read',
    author: 'Elena Papadopoulos',
    date: 'Jan 15, 2026',
    excerpt: 'Discover the lesser-known villages, secret beaches, and authentic tavernas that most tourists miss on this magical Greek island.',
    trending: true,
  },
  {
    id: '2',
    title: 'Tokyo Street Food: A Culinary Journey Through the Alleys',
    category: 'food',
    thumbnail: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80',
    readTime: '8 min read',
    author: 'Kenji Tanaka',
    date: 'Jan 12, 2026',
    excerpt: 'From ramen shops to yakitori stalls, explore the vibrant street food scene that makes Tokyo a food lover\'s paradise.',
    trending: true,
  },
  {
    id: '3',
    title: 'Capturing Northern Lights: Photography Tips from Iceland',
    category: 'photography',
    thumbnail: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600&q=80',
    readTime: '15 min read',
    author: 'Sarah Mitchell',
    date: 'Jan 10, 2026',
    excerpt: 'Professional techniques for photographing the aurora borealis, from camera settings to the best locations.',
    trending: false,
  },
  {
    id: '4',
    title: '48 Hours in Barcelona: The Perfect Weekend Itinerary',
    category: 'city-guides',
    thumbnail: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=600&q=80',
    readTime: '6 min read',
    author: 'Marc Johnson',
    date: 'Jan 8, 2026',
    excerpt: 'Maximize your time in Barcelona with this carefully curated itinerary covering Gaudí, tapas, and the best viewpoints.',
    trending: true,
  },
  {
    id: '5',
    title: 'Solo Travel in Southeast Asia: A Complete Safety Guide',
    category: 'adventure',
    thumbnail: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=600&q=80',
    readTime: '20 min read',
    author: 'Lisa Chen',
    date: 'Jan 5, 2026',
    excerpt: 'Everything you need to know about traveling solo through Thailand, Vietnam, Cambodia, and beyond.',
    trending: false,
  },
  {
    id: '6',
    title: 'Bali Wellness Retreats: Finding Your Inner Peace',
    category: 'wellness',
    thumbnail: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80',
    readTime: '10 min read',
    author: 'Maya Dewi',
    date: 'Jan 3, 2026',
    excerpt: 'The best yoga retreats, meditation centers, and spa experiences for a rejuvenating Bal getaway.',
    trending: false,
  },
  {
    id: '7',
    title: 'New York on a Budget: Free & Cheap Activities',
    category: 'city-guides',
    thumbnail: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&q=80',
    readTime: '9 min read',
    author: 'Mike Ross',
    date: 'Dec 28, 2025',
    excerpt: 'Experience the best of NYC without breaking the bank. Museums, parks, and hidden gems that cost little to nothing.',
    trending: true,
  },
  {
    id: '8',
    title: 'Safari Photography: Capturing Wildlife in Kenya',
    category: 'photography',
    thumbnail: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&q=80',
    readTime: '14 min read',
    author: 'David Ochieng',
    date: 'Dec 25, 2025',
    excerpt: 'Tips from a professional wildlife photographer on capturing the Big Five and the Great Migration.',
    trending: false,
  },
  {
    id: '9',
    title: 'Italian Pasta Making: A Culinary Journey Through Regions',
    category: 'food',
    thumbnail: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600&q=80',
    readTime: '11 min read',
    author: 'Isabella Romano',
    date: 'Dec 22, 2025',
    excerpt: 'From Bologna\'s tagliatelle to Sicily\'s pasta alla Norma, explore Italy\'s rich pasta traditions.',
    trending: false,
  },
];

export function ResourcesPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedResources, setSavedResources] = useState<string[]>([]);

  const filteredResources = resources.filter((resource) => {
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    const matchesSearch = 
      resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleSave = (id: string) => {
    setSavedResources((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const trendingResources = resources.filter((r) => r.trending).slice(0, 3);

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-mesh pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h1 className="text-4xl lg:text-6xl font-serif font-bold text-travora-slate mb-6">
            Travel <span className="text-travora-green">Resources</span>
          </h1>
          <p className="text-lg text-travora-slate/70">
            Expert guides, tips, and inspiration for your next adventure
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="max-w-2xl mx-auto mb-12"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-travora-slate/40" />
            <Input
              type="text"
              placeholder="Search guides, destinations, tips..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 py-6 glass-input w-full text-lg"
            />
          </div>
        </motion.div>

        {/* Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex gap-2 overflow-x-auto pb-4 mb-12 custom-scrollbar justify-center"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-travora-green text-white shadow-glow'
                  : 'glass-pill text-travora-slate hover:bg-white/70'
              }`}
            >
              <cat.icon className="w-4 h-4" />
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Trending Section */}
        {!searchQuery && selectedCategory === 'all' && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="mb-16"
          >
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-travora-green" />
              <h2 className="text-xl font-semibold text-travora-slate">Trending Now</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {trendingResources.map((resource, index) => (
                <motion.div
                  key={resource.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="glass-card rounded-2xl overflow-hidden cursor-pointer group"
                >
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={resource.thumbnail}
                      alt={resource.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <Badge className="absolute top-3 left-3 bg-travora-green text-white border-0">
                      Trending
                    </Badge>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-travora-slate/60 mb-1">{resource.category}</p>
                    <h3 className="font-semibold text-travora-slate line-clamp-2 group-hover:text-travora-green transition-colors">
                      {resource.title}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Resources Grid */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-travora-slate">
              {searchQuery ? 'Search Results' : 'All Guides'}
            </h2>
            <span className="text-sm text-travora-slate/60">
              {filteredResources.length} guides
            </span>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredResources.map((resource, index) => (
                <motion.article
                  key={resource.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ y: -5 }}
                  className="glass-card rounded-2xl overflow-hidden group cursor-pointer"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={resource.thumbnail}
                      alt={resource.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    
                    {/* Save Button */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSave(resource.id);
                      }}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
                    >
                      <Bookmark
                        className={`w-4 h-4 transition-colors ${
                          savedResources.includes(resource.id)
                            ? 'fill-travora-green text-travora-green'
                            : 'text-white'
                        }`}
                      />
                    </motion.button>

                    {/* Category Badge */}
                    <Badge className="absolute bottom-3 left-3 bg-white/90 text-travora-slate border-0">
                      {categories.find((c) => c.id === resource.category)?.label}
                    </Badge>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="font-serif font-semibold text-lg text-travora-slate mb-2 line-clamp-2 group-hover:text-travora-green transition-colors">
                      {resource.title}
                    </h3>
                    <p className="text-sm text-travora-slate/70 mb-4 line-clamp-2">
                      {resource.excerpt}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center justify-between text-xs text-travora-slate/60">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {resource.author}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {resource.readTime}
                        </span>
                      </div>
                      <span>{resource.date}</span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>

          {filteredResources.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="w-20 h-20 rounded-full bg-travora-slate/10 flex items-center justify-center mx-auto mb-4">
                <Search className="w-10 h-10 text-travora-slate/40" />
              </div>
              <h3 className="text-xl font-semibold text-travora-slate mb-2">
                No guides found
              </h3>
              <p className="text-travora-slate/60">
                Try adjusting your search or category filter
              </p>
            </motion.div>
          )}
        </div>

        {/* Newsletter CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 glass-card rounded-3xl p-8 lg:p-12 text-center"
        >
          <h2 className="text-2xl font-serif font-bold text-travora-slate mb-4">
            Get Travel Tips Delivered to Your Inbox
          </h2>
          <p className="text-travora-slate/70 mb-6 max-w-md mx-auto">
            Subscribe to our newsletter for exclusive guides, deals, and travel inspiration.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="glass-input flex-1"
            />
            <Button className="bg-travora-green hover:bg-travora-forest text-white shadow-glow">
              Subscribe
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default ResourcesPage;
