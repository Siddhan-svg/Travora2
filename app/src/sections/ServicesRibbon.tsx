import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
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
  Clock
} from 'lucide-react';

const services = [
  {
    id: 'ai-concierge',
    title: 'AI Concierge',
    description: '24/7 personalized travel assistance powered by advanced AI',
    icon: Bot,
    color: 'from-travora-green to-travora-forest',
  },
  {
    id: 'budget-tracking',
    title: 'Budget Tracking',
    description: 'Real-time expense monitoring and smart budget recommendations',
    icon: Wallet,
    color: 'from-blue-500 to-blue-700',
  },
  {
    id: 'smart-routing',
    title: 'Smart Routing',
    description: 'Optimized itineraries based on your preferences and time',
    icon: MapPin,
    color: 'from-purple-500 to-purple-700',
  },
  {
    id: 'itinerary',
    title: 'Auto Itinerary',
    description: 'Automatically generated day-by-day travel plans',
    icon: Calendar,
    color: 'from-orange-500 to-orange-700',
  },
  {
    id: 'flights',
    title: 'Flight Deals',
    description: 'Exclusive discounts on flights worldwide',
    icon: Plane,
    color: 'from-sky-500 to-sky-700',
  },
  {
    id: 'hotels',
    title: 'Hotel Booking',
    description: 'Curated selection of accommodations for every budget',
    icon: Hotel,
    color: 'from-pink-500 to-pink-700',
  },
  {
    id: 'dining',
    title: 'Dining Guide',
    description: 'Local restaurant recommendations and reservations',
    icon: Utensils,
    color: 'from-red-500 to-red-700',
  },
  {
    id: 'experiences',
    title: 'Experiences',
    description: 'Unique activities and tours handpicked for you',
    icon: Camera,
    color: 'from-teal-500 to-teal-700',
  },
  {
    id: 'insurance',
    title: 'Travel Insurance',
    description: 'Comprehensive coverage for peace of mind',
    icon: Shield,
    color: 'from-indigo-500 to-indigo-700',
  },
  {
    id: 'support',
    title: '24/7 Support',
    description: 'Round-the-clock assistance wherever you are',
    icon: Clock,
    color: 'from-amber-500 to-amber-700',
  },
];

export function ServicesRibbon() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section ref={containerRef} className="py-20 lg:py-32 overflow-hidden bg-gradient-mesh">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-travora-green/10 text-travora-green text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="text-3xl lg:text-5xl font-serif font-bold text-travora-slate mb-4">
            Everything You Need to
            <span className="text-travora-green"> Travel Smart</span>
          </h2>
          <p className="text-lg text-travora-slate/70 max-w-2xl mx-auto">
            From planning to booking, tracking to experiencing — we've got you covered
          </p>
        </motion.div>
      </div>

      {/* Scrolling Ribbon */}
      <div className="relative">
        {/* Gradient Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-travora-cream to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-travora-cream to-transparent z-10 pointer-events-none" />

        {/* First Row - Left to Right */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex gap-6 mb-6"
        >
          <motion.div
            animate={{ x: [0, -1920] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 40,
                ease: 'linear',
              },
            }}
            className="flex gap-6"
          >
            {[...services, ...services].map((service, index) => (
              <ServiceCard key={`${service.id}-${index}`} service={service} />
            ))}
          </motion.div>
        </motion.div>

        {/* Second Row - Right to Left */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex gap-6"
        >
          <motion.div
            animate={{ x: [-1920, 0] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 45,
                ease: 'linear',
              },
            }}
            className="flex gap-6"
          >
            {[...services.reverse(), ...services].map((service, index) => (
              <ServiceCard key={`${service.id}-reverse-${index}`} service={service} />
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: 'AI-Powered Planning',
              description: 'Our advanced AI learns your preferences and creates personalized travel plans in seconds.',
              stat: '10M+',
              statLabel: 'Plans Generated',
            },
            {
              title: 'Real-Time Sync',
              description: 'All your bookings, itineraries, and expenses sync instantly across all your devices.',
              stat: '99.9%',
              statLabel: 'Uptime',
            },
            {
              title: 'Global Coverage',
              description: 'Access to over 2 million hotels, 500 airlines, and countless experiences worldwide.',
              stat: '200+',
              statLabel: 'Countries',
            },
          ].map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              className="glass-card p-8 rounded-3xl text-center group hover:shadow-glass-lg transition-all duration-500"
            >
              <p className="text-4xl font-serif font-bold text-travora-green mb-2">
                {feature.stat}
              </p>
              <p className="text-sm text-travora-slate/60 mb-4">{feature.statLabel}</p>
              <h3 className="text-xl font-semibold text-travora-slate mb-3">
                {feature.title}
              </h3>
              <p className="text-travora-slate/70 text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: typeof services[0] }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      className="flex-shrink-0 w-80 glass-card p-6 rounded-2xl cursor-pointer group transition-all duration-300 hover:shadow-glass-lg"
    >
      <div className="flex items-start gap-4">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-lg group-hover:shadow-glow transition-shadow`}>
          <service.icon className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-travora-slate mb-1 group-hover:text-travora-green transition-colors">
            {service.title}
          </h3>
          <p className="text-sm text-travora-slate/60 line-clamp-2">
            {service.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default ServicesRibbon;
