import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { 
  MapPin, 
  Calendar, 
  Wallet, 
  Users, 
  Sparkles,
  ArrowRight,
  Check,
  Palmtree,
  Mountain,
  Building2,
  Utensils,
  Camera,
  Music,
  Briefcase,
  Heart
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const steps = [
  { id: 'destination', title: 'Where do you want to go?', icon: MapPin },
  { id: 'duration', title: 'How long is your trip?', icon: Calendar },
  { id: 'budget', title: "What's your budget range?", icon: Wallet },
  { id: 'travelers', title: 'Who is traveling?', icon: Users },
  { id: 'interests', title: 'What are you interested in?', icon: Sparkles },
];

const budgetRanges = [
  { id: 'budget', label: 'Budget', range: '$500 - $1,500', description: 'Hostels, street food, public transport' },
  { id: 'moderate', label: 'Moderate', range: '$1,500 - $4,000', description: 'Mid-range hotels, restaurants, some tours' },
  { id: 'luxury', label: 'Luxury', range: '$4,000 - $10,000', description: '4-5 star hotels, fine dining, private tours' },
  { id: 'ultra', label: 'Ultra Luxury', range: '$10,000+', description: 'Exclusive resorts, private jets, VIP experiences' },
];

const travelerOptions = [
  { id: 'solo', label: 'Solo', icon: User, description: 'Just me' },
  { id: 'couple', label: 'Couple', icon: Heart, description: 'Me and my partner' },
  { id: 'family', label: 'Family', icon: Users, description: 'With kids' },
  { id: 'friends', label: 'Friends', icon: Users, description: 'Group trip' },
];

const interestOptions = [
  { id: 'adventure', label: 'Adventure', icon: Mountain },
  { id: 'beach', label: 'Beach', icon: Palmtree },
  { id: 'city', label: 'City Break', icon: Building2 },
  { id: 'food', label: 'Food & Dining', icon: Utensils },
  { id: 'culture', label: 'Culture', icon: Camera },
  { id: 'nightlife', label: 'Nightlife', icon: Music },
  { id: 'business', label: 'Business', icon: Briefcase },
  { id: 'romance', label: 'Romance', icon: Heart },
];

const popularDestinations = [
  'Paris, France',
  'Tokyo, Japan',
  'Bali, Indonesia',
  'New York, USA',
  'Barcelona, Spain',
  'Dubai, UAE',
  'Santorini, Greece',
  'Maldives',
];

const durationOptions = [
  { value: 'weekend', label: 'Weekend (2-3 days)' },
  { value: 'week', label: 'One Week (5-7 days)' },
  { value: 'two-weeks', label: 'Two Weeks (10-14 days)' },
  { value: 'month', label: 'One Month (30 days)' },
  { value: 'longer', label: 'Longer (1+ months)' },
];

function User(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export function SetupInterview() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const { 
    preferences, 
    setPreferences, 
    showOnboarding, 
    setShowOnboarding,
    user,
    setCurrentPage
  } = useStore();

  const [localPreferences, setLocalPreferences] = useState({
    destination: preferences.destination || '',
    duration: preferences.duration || '',
    budget: preferences.budget || '',
    travelers: preferences.travelers || 1,
    interests: [...(preferences.interests || [])],
  });

  const [customDestination, setCustomDestination] = useState('');

  useEffect(() => {
    if (showOnboarding) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showOnboarding]);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    setPreferences(localPreferences);
    setShowSuccess(true);
    setTimeout(() => {
      setIsExiting(true);
      setTimeout(() => {
        setShowOnboarding(false);
        setIsExiting(false);
        setShowSuccess(false);
        setCurrentStep(0);
        setCurrentPage('offers');
      }, 500);
    }, 2000);
  };

  const handleSkip = () => {
    setIsExiting(true);
    setTimeout(() => {
      setShowOnboarding(false);
      setIsExiting(false);
      setCurrentStep(0);
    }, 500);
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return !!(localPreferences.destination || customDestination);
      case 1:
        return !!localPreferences.duration;
      case 2:
        return !!localPreferences.budget;
      case 3:
        return localPreferences.travelers > 0;
      case 4:
        return localPreferences.interests.length > 0;
      default:
        return true;
    }
  };

  const progress = ((currentStep + 1) / steps.length) * 100;

  const renderStepContent = () => {
    const step = steps[currentStep];

    switch (step.id) {
      case 'destination':
        return (
          <div className="space-y-6">
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-travora-green" />
              <input
                type="text"
                value={customDestination}
                onChange={(e) => {
                  setCustomDestination(e.target.value);
                  setLocalPreferences({ ...localPreferences, destination: e.target.value });
                }}
                placeholder="Enter a destination..."
                className="w-full pl-12 pr-4 py-4 rounded-2xl glass-input text-lg"
              />
            </div>
            <div>
              <p className="text-sm text-travora-slate/60 mb-3">Popular destinations</p>
              <div className="flex flex-wrap gap-2">
                {popularDestinations.map((dest) => (
                  <motion.button
                    key={dest}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setCustomDestination(dest);
                      setLocalPreferences({ ...localPreferences, destination: dest });
                    }}
                    className={`px-4 py-2 rounded-full text-sm transition-all ${
                      localPreferences.destination === dest
                        ? 'bg-travora-green text-white shadow-glow'
                        : 'glass-pill text-travora-slate hover:bg-white/70'
                    }`}
                  >
                    {dest}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        );

      case 'duration':
        return (
          <div className="grid grid-cols-1 gap-3">
            {durationOptions.map((option) => (
              <motion.button
                key={option.value}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setLocalPreferences({ ...localPreferences, duration: option.value })}
                className={`p-4 rounded-2xl text-left transition-all ${
                  localPreferences.duration === option.value
                    ? 'bg-travora-green text-white shadow-glow'
                    : 'glass-card-hover text-travora-slate'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{option.label}</span>
                  {localPreferences.duration === option.value && (
                    <Check className="w-5 h-5" />
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        );

      case 'budget':
        return (
          <div className="grid grid-cols-1 gap-3">
            {budgetRanges.map((range) => (
              <motion.button
                key={range.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setLocalPreferences({ ...localPreferences, budget: range.id })}
                className={`p-4 rounded-2xl text-left transition-all ${
                  localPreferences.budget === range.id
                    ? 'bg-travora-green text-white shadow-glow'
                    : 'glass-card-hover text-travora-slate'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium">{range.label}</span>
                  <span className={`text-sm ${localPreferences.budget === range.id ? 'text-white/80' : 'text-travora-green'}`}>
                    {range.range}
                  </span>
                </div>
                <p className={`text-xs ${localPreferences.budget === range.id ? 'text-white/70' : 'text-travora-slate/60'}`}>
                  {range.description}
                </p>
              </motion.button>
            ))}
          </div>
        );

      case 'travelers':
        return (
          <div className="grid grid-cols-2 gap-4">
            {travelerOptions.map((option) => (
              <motion.button
                key={option.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const count = option.id === 'solo' ? 1 : option.id === 'couple' ? 2 : option.id === 'family' ? 4 : 6;
                  setLocalPreferences({ ...localPreferences, travelers: count });
                }}
                className={`p-6 rounded-2xl text-center transition-all ${
                  (option.id === 'solo' && localPreferences.travelers === 1) ||
                  (option.id === 'couple' && localPreferences.travelers === 2) ||
                  (option.id === 'family' && localPreferences.travelers === 4) ||
                  (option.id === 'friends' && localPreferences.travelers === 6)
                    ? 'bg-travora-green text-white shadow-glow'
                    : 'glass-card-hover text-travora-slate'
                }`}
              >
                <option.icon className="w-8 h-8 mx-auto mb-3" />
                <p className="font-medium">{option.label}</p>
                <p className={`text-xs mt-1 ${
                  (option.id === 'solo' && localPreferences.travelers === 1) ||
                  (option.id === 'couple' && localPreferences.travelers === 2) ||
                  (option.id === 'family' && localPreferences.travelers === 4) ||
                  (option.id === 'friends' && localPreferences.travelers === 6)
                    ? 'text-white/70'
                    : 'text-travora-slate/60'
                }`}>
                  {option.description}
                </p>
              </motion.button>
            ))}
          </div>
        );

      case 'interests':
        return (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {interestOptions.map((interest) => {
              const isSelected = localPreferences.interests.includes(interest.id);
              return (
                <motion.button
                  key={interest.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    const newInterests = isSelected
                      ? localPreferences.interests.filter((i) => i !== interest.id)
                      : [...localPreferences.interests, interest.id];
                    setLocalPreferences({ ...localPreferences, interests: newInterests });
                  }}
                  className={`p-4 rounded-2xl text-center transition-all ${
                    isSelected
                      ? 'bg-travora-green text-white shadow-glow'
                      : 'glass-card-hover text-travora-slate'
                  }`}
                >
                  <interest.icon className="w-6 h-6 mx-auto mb-2" />
                  <p className="text-sm font-medium">{interest.label}</p>
                </motion.button>
              );
            })}
          </div>
        );

      default:
        return null;
    }
  };

  if (!showOnboarding) return null;

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ backdropFilter: 'blur(0px)' }}
            animate={{ backdropFilter: 'blur(40px)' }}
            exit={{ backdropFilter: 'blur(0px)' }}
            className="absolute inset-0 bg-travora-slate/60"
            onClick={handleSkip}
          />

          {/* Content */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl mx-4"
          >
            {showSuccess ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="glass-card rounded-3xl p-12 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', damping: 10, stiffness: 200, delay: 0.2 }}
                  className="w-24 h-24 rounded-full bg-travora-green flex items-center justify-center mx-auto mb-6 shadow-glow-lg"
                >
                  <Check className="w-12 h-12 text-white" />
                </motion.div>
                <h2 className="text-3xl font-serif font-bold text-travora-slate mb-3">
                  Perfect, {user?.name || 'Traveler'}!
                </h2>
                <p className="text-travora-slate/70">
                  We're finding the best travel options for you...
                </p>
              </motion.div>
            ) : (
              <div className="glass-card rounded-3xl overflow-hidden">
                {/* Progress Bar */}
                <div className="px-8 pt-8 pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-travora-green/10 flex items-center justify-center">
                        {(() => {
                          const Icon = steps[currentStep].icon;
                          return <Icon className="w-5 h-5 text-travora-green" />;
                        })()}
                      </div>
                      <div>
                        <p className="text-xs text-travora-slate/60 uppercase tracking-wider">
                          Step {currentStep + 1} of {steps.length}
                        </p>
                        <h2 className="text-xl font-serif font-semibold text-travora-slate">
                          {steps[currentStep].title}
                        </h2>
                      </div>
                    </div>
                    <button
                      onClick={handleSkip}
                      className="text-sm text-travora-slate/50 hover:text-travora-slate transition-colors"
                    >
                      Skip
                    </button>
                  </div>
                  <div className="h-1 bg-travora-slate/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-travora-green"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                    />
                  </div>
                </div>

                {/* Step Content */}
                <div className="px-8 py-6 max-h-[50vh] overflow-y-auto custom-scrollbar">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentStep}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      {renderStepContent()}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Navigation */}
                <div className="px-8 py-6 border-t border-white/20 flex items-center justify-between">
                  <Button
                    variant="ghost"
                    onClick={handleBack}
                    disabled={currentStep === 0}
                    className="text-travora-slate disabled:opacity-30"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className="bg-travora-green hover:bg-travora-forest text-white px-8 shadow-glow magnetic-btn disabled:opacity-50"
                  >
                    {currentStep === steps.length - 1 ? (
                      <>
                        <Sparkles className="w-4 h-4 mr-2" />
                        Find My Trip
                      </>
                    ) : (
                      <>
                        Next
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default SetupInterview;
