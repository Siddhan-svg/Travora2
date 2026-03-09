import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { 
  Target, 
  Eye, 
  Heart, 
  Users, 
  Globe, 
  Award,
  ArrowRight,
  Quote
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const timeline = [
  {
    year: '2019',
    title: 'The Beginning',
    description: 'Travora was founded with a simple mission: to make travel planning effortless and personalized using AI technology.',
    milestone: 'Company Founded',
  },
  {
    year: '2020',
    title: 'AI Breakthrough',
    description: 'Launched our proprietary AI concierge, capable of understanding natural language and creating personalized itineraries.',
    milestone: '10,000 Users',
  },
  {
    year: '2021',
    title: 'Global Expansion',
    description: 'Expanded to 50+ countries, partnering with local guides and experience providers worldwide.',
    milestone: 'Series A Funding',
  },
  {
    year: '2022',
    title: 'Mobile Revolution',
    description: 'Released our award-winning mobile app, bringing AI-powered travel planning to millions of users.',
    milestone: '1M Downloads',
  },
  {
    year: '2023',
    title: 'Enterprise Launch',
    description: 'Introduced Travora for Business, helping companies manage corporate travel with the same AI-powered ease.',
    milestone: '500+ Business Clients',
  },
  {
    year: '2024',
    title: 'Sustainability Focus',
    description: 'Committed to carbon-neutral travel by partnering with eco-friendly hotels and offset programs.',
    milestone: 'Carbon Neutral',
  },
  {
    year: '2025',
    title: 'The Future',
    description: 'Continuing to innovate with next-gen AI, VR travel previews, and seamless global connectivity.',
    milestone: '5M+ Happy Travelers',
  },
];

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    description: 'To democratize travel planning by making world-class AI assistance accessible to every traveler, everywhere.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    description: 'A world where anyone can explore the globe with confidence, supported by intelligent technology that understands their unique preferences.',
  },
  {
    icon: Heart,
    title: 'Our Values',
    description: 'We believe in transparency, sustainability, and putting the traveler first in everything we do.',
  },
];

const stats = [
  { value: '5M+', label: 'Happy Travelers', icon: Users },
  { value: '150+', label: 'Countries Covered', icon: Globe },
  { value: '50+', label: 'Industry Awards', icon: Award },
];

const team = [
  {
    name: 'Sarah Chen',
    role: 'CEO & Co-Founder',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    quote: 'Travel should be about the experience, not the planning.',
  },
  {
    name: 'Marcus Johnson',
    role: 'CTO & Co-Founder',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    quote: 'AI is the future of personalized travel.',
  },
  {
    name: 'Elena Rodriguez',
    role: 'Head of Design',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
    quote: 'Beautiful design makes travel planning a joy.',
  },
  {
    name: 'David Kim',
    role: 'Head of Product',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    quote: 'Every feature should solve a real traveler problem.',
  },
];

export function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start end', 'end start'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-mesh pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <h1 className="text-4xl lg:text-6xl font-serif font-bold text-travora-slate mb-6">
            We're on a Mission to
            <span className="text-travora-green"> Transform Travel</span>
          </h1>
          <p className="text-lg text-travora-slate/70 mb-8">
            Born from a passion for exploration and a belief in technology's power to enhance human experiences, 
            Travora is reimagining how the world travels.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-travora-green/10 flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="w-6 h-6 text-travora-green" />
                </div>
                <p className="text-3xl font-serif font-bold text-travora-slate">{stat.value}</p>
                <p className="text-sm text-travora-slate/60">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 mb-32"
        >
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 rounded-3xl text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-travora-green to-travora-forest flex items-center justify-center mx-auto mb-6 shadow-glow">
                <value.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-serif font-bold text-travora-slate mb-4">
                {value.title}
              </h3>
              <p className="text-travora-slate/70">{value.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Timeline Section */}
        <div ref={timelineRef} className="relative mb-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-travora-slate mb-4">
              Our Journey
            </h2>
            <p className="text-travora-slate/70">
              From a small startup to a global travel platform
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative max-w-4xl mx-auto">
            {/* Vertical Line */}
            <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-0.5 bg-travora-slate/10">
              <motion.div
                style={{ height: lineHeight }}
                className="w-full bg-travora-green"
              />
            </div>

            {/* Timeline Items */}
            <div className="space-y-16">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className={`relative flex items-center gap-8 ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Content */}
                  <div className={`flex-1 ml-20 lg:ml-0 ${
                    index % 2 === 0 ? 'lg:pr-16 lg:text-right' : 'lg:pl-16'
                  }`}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="glass-card p-6 rounded-2xl inline-block"
                    >
                      <span className="inline-block px-3 py-1 rounded-full bg-travora-green/10 text-travora-green text-sm font-medium mb-3">
                        {item.milestone}
                      </span>
                      <h3 className="text-2xl font-serif font-bold text-travora-slate mb-2">
                        {item.year}: {item.title}
                      </h3>
                      <p className="text-travora-slate/70">{item.description}</p>
                    </motion.div>
                  </div>

                  {/* Center Dot */}
                  <div className="absolute left-8 lg:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-travora-green border-4 border-white shadow-glow" />

                  {/* Spacer for alternating layout */}
                  <div className="hidden lg:block flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-travora-slate mb-4">
              Meet Our Team
            </h2>
            <p className="text-travora-slate/70">
              The passionate people behind Travora
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="glass-card rounded-2xl overflow-hidden group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  
                  {/* Quote */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <Quote className="w-6 h-6 text-travora-green mb-2" />
                    <p className="text-white text-sm italic">{member.quote}</p>
                  </div>
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-semibold text-travora-slate">{member.name}</h3>
                  <p className="text-sm text-travora-slate/60">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-3xl p-8 lg:p-12 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-travora-green/10 to-travora-forest/10" />
          <div className="relative">
            <h2 className="text-3xl font-serif font-bold text-travora-slate mb-4">
              Join Our Journey
            </h2>
            <p className="text-travora-slate/70 mb-8 max-w-xl mx-auto">
              We're always looking for passionate people who share our vision of transforming travel. 
              Check out our open positions or drop us a line.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-travora-green hover:bg-travora-forest text-white px-8 shadow-glow"
              >
                View Careers
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-travora-slate/20 text-travora-slate"
              >
                Contact Us
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default AboutPage;
