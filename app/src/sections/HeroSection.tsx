import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { ArrowRight, Sparkles, Play, Home, Wallet, Bot, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  const { user, isAuthenticated, setShowOnboarding, setCurrentPage } = useStore();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      setShowOnboarding(true);
    } else {
      setCurrentPage('signup');
    }
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-mesh">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Orbs */}
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 rounded-full bg-travora-green/10 blur-3xl"
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-travora-sage/20 blur-3xl"
          animate={{
            x: [0, -20, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full bg-travora-forest/5 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(to right, #2E363D 1px, transparent 1px),
              linear-gradient(to bottom, #2E363D 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center lg:text-left"
          >
            {/* Greeting Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 glass-pill mb-6"
            >
              <Sparkles className="w-4 h-4 text-travora-green" />
              <span className="text-sm text-travora-slate">
                {isAuthenticated ? `Welcome back, ${user?.name}` : 'Your AI Travel Companion'}
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-travora-slate leading-tight mb-6"
            >
              Hi there
              {isAuthenticated && (
                <span className="text-travora-green">, {user?.name}</span>
              )}
              <span className="block text-travora-sage italic font-light mt-2">
                It's Time to Travel
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-travora-slate/70 max-w-xl mx-auto lg:mx-0 mb-8"
            >
              Discover personalized travel experiences powered by AI. From planning to booking, 
              Travora makes every journey unforgettable.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button
                onClick={handleGetStarted}
                size="lg"
                className="bg-travora-green hover:bg-travora-forest text-white px-8 py-6 text-lg rounded-2xl shadow-glow magnetic-btn group"
              >
                Start Your Journey
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => setCurrentPage('services')}
                className="border-travora-slate/20 text-travora-slate hover:bg-travora-slate/5 px-8 py-6 text-lg rounded-2xl group"
              >
                <Play className="w-5 h-5 mr-2 text-travora-green group-hover:scale-110 transition-transform" />
                Watch Demo
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-8 justify-center lg:justify-start mt-12"
            >
              {[
                { value: '500K+', label: 'Happy Travelers' },
                { value: '150+', label: 'Countries' },
                { value: '4.9', label: 'App Rating' },
              ].map((stat, index) => (
                <div key={index} className="text-center lg:text-left">
                  <p className="text-2xl lg:text-3xl font-serif font-bold text-travora-green">
                    {stat.value}
                  </p>
                  <p className="text-sm text-travora-slate/60">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - iPhone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="relative flex items-center justify-center"
          >
            {/* iPhone Mockup */}
            <motion.div
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative z-10"
            >
              <div className="relative w-[280px] sm:w-[320px] lg:w-[360px] rounded-[42px] border border-white/60 bg-white/70 p-3 shadow-[0_30px_80px_rgba(15,23,42,0.18)] backdrop-blur-xl">
                <div className="mx-auto mb-3 h-6 w-24 rounded-full bg-slate-900/80" />
                <div className="rounded-[30px] bg-white/80 p-4 shadow-inner">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-sm text-travora-slate/70">
                      Hi there,
                      <span className="ml-1 font-semibold text-travora-slate">Traveler!</span>
                    </div>
                    <div className="h-8 w-8 rounded-full bg-travora-green/20 text-travora-green flex items-center justify-center text-xs font-semibold">
                      T
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white/90 border border-white/80 p-4 shadow-sm">
                    <div className="text-xs text-travora-slate/60">Global Budget</div>
                    <div className="text-2xl font-semibold text-travora-green">$4,755</div>
                    <div className="text-xs text-travora-slate/50">$5,000 total</div>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-white/90 border border-white/80 p-3 shadow-sm">
                      <div className="text-xs text-travora-slate/60">Spent Today</div>
                      <div className="text-sm font-semibold text-travora-slate">$245</div>
                      <div className="text-[11px] text-travora-slate/50">82% of daily</div>
                    </div>
                    <div className="rounded-2xl bg-white/90 border border-white/80 p-3 shadow-sm">
                      <div className="text-xs text-travora-slate/60">Upcoming</div>
                      <div className="text-sm font-semibold text-travora-slate">Beach Tour</div>
                      <div className="text-[11px] text-travora-slate/50">2:00 PM</div>
                    </div>
                  </div>

                  <div className="mt-3 rounded-2xl bg-white/90 border border-white/80 p-3 shadow-sm">
                    <div className="text-xs text-travora-slate/60">Budget Pulse</div>
                    <div className="mt-2 h-2 w-full rounded-full bg-travora-slate/10 overflow-hidden">
                      <div className="h-full w-[75%] bg-travora-green" />
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between rounded-2xl bg-white/90 border border-white/80 px-4 py-3 shadow-sm">
                    <div className="flex flex-col items-center gap-1 text-[10px] text-travora-slate/60">
                      <Home className="h-4 w-4 text-travora-green" />
                      Home
                    </div>
                    <div className="flex flex-col items-center gap-1 text-[10px] text-travora-slate/60">
                      <Wallet className="h-4 w-4" />
                      Budget
                    </div>
                    <div className="flex flex-col items-center gap-1 text-[10px] text-travora-slate/60">
                      <Bot className="h-4 w-4" />
                      AI
                    </div>
                    <div className="flex flex-col items-center gap-1 text-[10px] text-travora-slate/60">
                      <Compass className="h-4 w-4" />
                      Discover
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Floating Cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="absolute left-0 lg:-left-8 top-1/4 glass-card p-4 rounded-2xl shadow-glass-lg z-20"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-travora-green/20 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-travora-green" />
                </div>
                <div>
                  <p className="text-sm font-medium text-travora-slate">AI Powered</p>
                  <p className="text-xs text-travora-slate/60">Smart recommendations</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
              className="absolute right-0 lg:-right-4 bottom-1/4 glass-card p-4 rounded-2xl shadow-glass-lg z-20"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-travora-sage/30 flex items-center justify-center">
                  <svg className="w-5 h-5 text-travora-forest" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-travora-slate">Save up to 40%</p>
                  <p className="text-xs text-travora-slate/60">Exclusive deals</p>
                </div>
              </div>
            </motion.div>

            {/* Background Glow */}
            <div className="absolute inset-0 flex items-center justify-center -z-10">
              <div className="w-[400px] h-[400px] rounded-full bg-travora-green/10 blur-3xl" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-travora-slate/20 flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ opacity: [1, 0.3, 1], y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-travora-green"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}

export default HeroSection;
