import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { 
  Bot, 
  Wallet, 
  MapPin, 
  Calendar, 
  Plane, 
  Hotel,
  Utensils,
  Camera,
  Shield,
  Clock,
  Sparkles,
  Check,
  ArrowRight,
  Star
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const services = [
  {
    id: 'ai-concierge',
    title: 'AI Travel Concierge',
    subtitle: 'Your 24/7 Personal Assistant',
    description: 'Experience the future of travel planning with our advanced AI concierge. Get personalized recommendations, instant booking assistance, and real-time support wherever you go.',
    icon: Bot,
    color: 'from-travora-green to-travora-forest',
    features: [
      'Natural language trip planning',
      'Real-time travel recommendations',
      '24/7 instant support',
      'Personalized suggestions based on your preferences',
      'Multi-language support',
    ],
    stats: [
      { value: '10M+', label: 'Queries Answered' },
      { value: '98%', label: 'Satisfaction Rate' },
      { value: '<2s', label: 'Response Time' },
    ],
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80',
  },
  {
    id: 'budget-tracking',
    title: 'Smart Budget Tracker',
    subtitle: 'Never Overspend Again',
    description: 'Keep your travel expenses in check with intelligent budget tracking. Set limits, get alerts, and receive smart recommendations to make the most of your money.',
    icon: Wallet,
    color: 'from-blue-500 to-blue-700',
    features: [
      'Real-time expense tracking',
      'Smart budget alerts',
      'Currency conversion',
      'Spending categorization',
      'Savings recommendations',
    ],
    stats: [
      { value: '$2.4B', label: 'Tracked Expenses' },
      { value: '32%', label: 'Avg. Savings' },
      { value: '150+', label: 'Currencies' },
    ],
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80',
  },
  {
    id: 'smart-routing',
    title: 'Intelligent Routing',
    subtitle: 'Optimized Itineraries',
    description: 'Let our AI create the perfect route for your journey. Minimize travel time, maximize experiences, and discover hidden gems along the way.',
    icon: MapPin,
    color: 'from-purple-500 to-purple-700',
    features: [
      'AI-optimized routes',
      'Traffic & weather integration',
      'Alternative path suggestions',
      'Local attraction recommendations',
      'Time-efficient scheduling',
    ],
    stats: [
      { value: '45%', label: 'Time Saved' },
      { value: '5M+', label: 'Routes Planned' },
      { value: '200+', label: 'Countries' },
    ],
    image: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80',
  },
  {
    id: 'auto-itinerary',
    title: 'Auto Itinerary Builder',
    subtitle: 'Plans That Build Themselves',
    description: 'Simply tell us your preferences, and watch as our AI crafts a perfect day-by-day itinerary tailored just for you. Adjust anytime, anywhere.',
    icon: Calendar,
    color: 'from-orange-500 to-orange-700',
    features: [
      'One-click itinerary generation',
      'Flexible scheduling',
      'Activity recommendations',
      'Restaurant reservations',
      'Real-time adjustments',
    ],
    stats: [
      { value: '12M+', label: 'Itineraries Built' },
      { value: '4.9', label: 'User Rating' },
      { value: '3min', label: 'Build Time' },
    ],
    image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&q=80',
  },
];

const additionalServices = [
  { icon: Plane, title: 'Flight Booking', description: 'Best prices on 500+ airlines' },
  { icon: Hotel, title: 'Hotel Reservations', description: '2M+ properties worldwide' },
  { icon: Utensils, title: 'Dining Guide', description: 'Curated local restaurants' },
  { icon: Camera, title: 'Experiences', description: 'Unique activities & tours' },
  { icon: Shield, title: 'Travel Insurance', description: 'Comprehensive coverage' },
  { icon: Clock, title: '24/7 Support', description: 'Always here to help' },
];

export function ServicesPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-mesh pt-24 pb-20">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <motion.div
          style={{ y: backgroundY }}
          className="absolute inset-0 opacity-30"
        >
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-travora-green/20 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-travora-sage/30 blur-3xl" />
        </motion.div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-flex items-center gap-2 glass-pill mb-6"
            >
              <Sparkles className="w-4 h-4 text-travora-green" />
              <span className="text-sm text-travora-slate">Powered by Advanced AI</span>
            </motion.div>

            <h1 className="text-4xl lg:text-6xl font-serif font-bold text-travora-slate mb-6">
              Services Designed for
              <span className="text-travora-green"> Modern Travelers</span>
            </h1>

            <p className="text-lg text-travora-slate/70 mb-8">
              From AI-powered planning to real-time budget tracking, our comprehensive suite 
              of services ensures every aspect of your journey is seamless and memorable.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-travora-green hover:bg-travora-forest text-white px-8 shadow-glow"
              >
                Explore All Features
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-travora-slate/20 text-travora-slate"
              >
                Watch Demo
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Services */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-32">
          {services.map((service, index) => (
            <ServiceSection
              key={service.id}
              service={service}
              isReversed={index % 2 === 1}
            />
          ))}
        </div>
      </div>

      {/* Additional Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-serif font-bold text-travora-slate mb-4">
            And Much More
          </h2>
          <p className="text-travora-slate/70">
            Comprehensive travel solutions for every need
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {additionalServices.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card p-6 rounded-2xl group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-travora-green/10 flex items-center justify-center mb-4 group-hover:bg-travora-green/20 transition-colors">
                <service.icon className="w-6 h-6 text-travora-green" />
              </div>
              <h3 className="font-semibold text-travora-slate mb-2 group-hover:text-travora-green transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-travora-slate/60">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="glass-card rounded-3xl p-8 lg:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-travora-green/10 to-travora-forest/10" />
          <div className="relative">
            <h2 className="text-3xl font-serif font-bold text-travora-slate mb-4">
              Ready to Experience the Future of Travel?
            </h2>
            <p className="text-travora-slate/70 mb-8 max-w-xl mx-auto">
              Join millions of travelers who trust Travora for their journey planning
            </p>
            <Button
              size="lg"
              className="bg-travora-green hover:bg-travora-forest text-white px-8 shadow-glow"
            >
              Get Started Free
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function ServiceSection({ 
  service, 
  isReversed
}: { 
  service: typeof services[0]; 
  isReversed: boolean;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const Icon = service.icon;

  return (
    <motion.div
      ref={sectionRef}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.2 }}
      className={`grid lg:grid-cols-2 gap-12 items-center ${isReversed ? 'lg:flex-row-reverse' : ''}`}
    >
      {/* Content */}
      <div className={`${isReversed ? 'lg:order-2' : ''}`}>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.3 }}
          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-lg`}
        >
          <Icon className="w-8 h-8 text-white" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
          className="text-sm font-medium text-travora-green mb-2"
        >
          {service.subtitle}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="text-3xl lg:text-4xl font-serif font-bold text-travora-slate mb-4"
        >
          {service.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="text-travora-slate/70 mb-6"
        >
          {service.description}
        </motion.p>

        {/* Features */}
        <motion.ul
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
          className="space-y-3 mb-8"
        >
          {service.features.map((feature, i) => (
            <motion.li
              key={feature}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="flex items-center gap-3"
            >
              <div className="w-5 h-5 rounded-full bg-travora-green/20 flex items-center justify-center flex-shrink-0">
                <Check className="w-3 h-3 text-travora-green" />
              </div>
              <span className="text-sm text-travora-slate/80">{feature}</span>
            </motion.li>
          ))}
        </motion.ul>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="flex gap-8"
        >
          {service.stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-serif font-bold text-travora-green">{stat.value}</p>
              <p className="text-xs text-travora-slate/60">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Image */}
      <motion.div
        className={`${isReversed ? 'lg:order-1' : ''}`}
        initial={{ opacity: 0, x: isReversed ? 50 : -50 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <div className="relative">
          <div className="glass-card rounded-3xl overflow-hidden">
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-80 lg:h-96 object-cover"
            />
          </div>
          
          {/* Floating Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 1.2 }}
            className="absolute -bottom-4 -right-4 glass-card p-4 rounded-2xl shadow-glass-lg"
          >
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
              <span className="font-semibold text-travora-slate">4.9</span>
              <span className="text-sm text-travora-slate/60">User Rating</span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default ServicesPage;
