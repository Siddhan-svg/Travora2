import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { 
  Check, 
  X, 
  Sparkles, 
  Zap, 
  Crown,
  ArrowRight,
  HelpCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const plans = [
  {
    id: 'basic',
    name: 'Basic',
    description: 'Perfect for occasional travelers',
    icon: Zap,
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      { text: 'AI trip planning (3 trips/month)', included: true },
      { text: 'Basic budget tracking', included: true },
      { text: 'Email support', included: true },
      { text: 'Mobile app access', included: true },
      { text: 'Advanced AI recommendations', included: false },
      { text: 'Real-time flight alerts', included: false },
      { text: 'Priority support', included: false },
      { text: 'Custom itineraries', included: false },
      { text: 'Travel insurance discounts', included: false },
      { text: 'VIP lounge access', included: false },
    ],
    cta: 'Get Started Free',
    popular: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'For serious travelers',
    icon: Sparkles,
    monthlyPrice: 19,
    yearlyPrice: 190,
    features: [
      { text: 'Unlimited AI trip planning', included: true },
      { text: 'Advanced budget tracking', included: true },
      { text: 'Priority email & chat support', included: true },
      { text: 'Mobile & desktop apps', included: true },
      { text: 'Advanced AI recommendations', included: true },
      { text: 'Real-time flight alerts', included: true },
      { text: 'Priority support', included: true },
      { text: 'Custom itineraries', included: true },
      { text: 'Travel insurance discounts', included: false },
      { text: 'VIP lounge access', included: false },
    ],
    cta: 'Start Pro Trial',
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'For travel businesses',
    icon: Crown,
    monthlyPrice: 99,
    yearlyPrice: 990,
    features: [
      { text: 'Everything in Pro', included: true },
      { text: 'Multi-user accounts (10+)', included: true },
      { text: 'Dedicated account manager', included: true },
      { text: 'API access', included: true },
      { text: 'White-label options', included: true },
      { text: 'Advanced analytics', included: true },
      { text: 'Custom integrations', included: true },
      { text: 'SLA guarantee', included: true },
      { text: 'Travel insurance discounts', included: true },
      { text: 'VIP lounge access', included: true },
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

const faqs = [
  {
    question: 'Can I switch plans anytime?',
    answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle.',
  },
  {
    question: 'Is there a free trial for Pro?',
    answer: 'Absolutely! Pro comes with a 14-day free trial. No credit card required to start.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, PayPal, and bank transfers for Enterprise plans.',
  },
  {
    question: 'Can I get a refund?',
    answer: 'Yes, we offer a 30-day money-back guarantee for all paid plans.',
  },
];

export function PricingPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const [isYearly, setIsYearly] = useState(false);
  const { setCurrentPage, setShowOnboarding } = useStore();

  const handleCta = (planId: string) => {
    if (planId === 'enterprise') {
      setCurrentPage('contact');
    } else if (planId === 'pro') {
      setShowOnboarding(true);
    } else {
      setCurrentPage('signup');
    }
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-mesh pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-flex items-center gap-2 glass-pill mb-6"
          >
            <Sparkles className="w-4 h-4 text-travora-green" />
            <span className="text-sm text-travora-slate">Simple, Transparent Pricing</span>
          </motion.div>

          <h1 className="text-4xl lg:text-6xl font-serif font-bold text-travora-slate mb-6">
            Choose Your
            <span className="text-travora-green"> Perfect Plan</span>
          </h1>

          <p className="text-lg text-travora-slate/70 mb-8">
            Start free and scale as you grow. All plans include core features with no hidden fees.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span className={`text-sm ${!isYearly ? 'text-travora-slate font-medium' : 'text-travora-slate/60'}`}>
              Monthly
            </span>
            <Switch
              checked={isYearly}
              onCheckedChange={setIsYearly}
            />
            <span className={`text-sm ${isYearly ? 'text-travora-slate font-medium' : 'text-travora-slate/60'}`}>
              Yearly
            </span>
            {isYearly && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="px-3 py-1 rounded-full bg-travora-green/10 text-travora-green text-xs font-medium"
              >
                Save 20%
              </motion.span>
            )}
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <PricingCard
                plan={plan}
                isYearly={isYearly}
                onCta={() => handleCta(plan.id)}
              />
            </motion.div>
          ))}
        </div>

        {/* Features Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-3xl p-8 lg:p-12 mb-20"
        >
          <h2 className="text-2xl font-serif font-bold text-travora-slate text-center mb-8">
            Compare All Features
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-travora-slate/10">
                  <th className="text-left py-4 px-4 text-travora-slate font-medium">Feature</th>
                  {plans.map((plan) => (
                    <th key={plan.id} className="text-center py-4 px-4 text-travora-slate font-medium">
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {plans[0].features.map((feature, featureIndex) => (
                  <tr key={feature.text} className="border-b border-travora-slate/5">
                    <td className="py-4 px-4 text-travora-slate/70">
                      <div className="flex items-center gap-2">
                        {feature.text}
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <HelpCircle className="w-4 h-4 text-travora-slate/40" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Learn more about this feature</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </td>
                    {plans.map((plan) => (
                      <td key={plan.id} className="text-center py-4 px-4">
                        {plan.features[featureIndex].included ? (
                          <Check className="w-5 h-5 text-travora-green mx-auto" />
                        ) : (
                          <X className="w-5 h-5 text-travora-slate/30 mx-auto" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* FAQs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-2xl font-serif font-bold text-travora-slate text-center mb-8">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 rounded-2xl"
              >
                <h3 className="font-semibold text-travora-slate mb-2">{faq.question}</h3>
                <p className="text-travora-slate/70 text-sm">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function PricingCard({ 
  plan, 
  isYearly, 
  onCta 
}: { 
  plan: typeof plans[0]; 
  isYearly: boolean;
  onCta: () => void;
}) {
  const Icon = plan.icon;
  const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className={`relative h-full ${plan.popular ? 'lg:-mt-4 lg:mb-4' : ''}`}
    >
      {/* Popular Badge */}
      {plan.popular && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute -top-4 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="px-4 py-1.5 rounded-full bg-travora-green text-white text-sm font-medium shadow-glow">
            Most Popular
          </div>
        </motion.div>
      )}

      <div
        className={`h-full glass-card rounded-3xl p-8 flex flex-col ${
          plan.popular ? 'glow-border' : ''
        }`}
      >
        {/* Header */}
        <div className="text-center mb-8">
          <div
            className={`w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center ${
              plan.popular
                ? 'bg-gradient-to-br from-travora-green to-travora-forest shadow-glow'
                : 'bg-travora-green/10'
            }`}
          >
            <Icon className={`w-7 h-7 ${plan.popular ? 'text-white' : 'text-travora-green'}`} />
          </div>
          <h3 className="text-2xl font-serif font-bold text-travora-slate mb-2">
            {plan.name}
          </h3>
          <p className="text-sm text-travora-slate/60">{plan.description}</p>
        </div>

        {/* Price */}
        <div className="text-center mb-8">
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-4xl font-serif font-bold text-travora-slate">
              ${price}
            </span>
            <span className="text-travora-slate/60">/{isYearly ? 'year' : 'month'}</span>
          </div>
          {price > 0 && (
            <p className="text-xs text-travora-slate/50 mt-1">
              {isYearly ? 'Billed annually' : 'Billed monthly'}
            </p>
          )}
        </div>

        {/* Features */}
        <ul className="space-y-3 mb-8 flex-1">
          {plan.features.map((feature) => (
            <li key={feature.text} className="flex items-center gap-3">
              {feature.included ? (
                <div className="w-5 h-5 rounded-full bg-travora-green/20 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-travora-green" />
                </div>
              ) : (
                <div className="w-5 h-5 rounded-full bg-travora-slate/10 flex items-center justify-center flex-shrink-0">
                  <X className="w-3 h-3 text-travora-slate/30" />
                </div>
              )}
              <span
                className={`text-sm ${
                  feature.included ? 'text-travora-slate/80' : 'text-travora-slate/40'
                }`}
              >
                {feature.text}
              </span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Button
          onClick={onCta}
          className={`w-full py-6 rounded-xl font-medium ${
            plan.popular
              ? 'bg-travora-green hover:bg-travora-forest text-white shadow-glow'
              : 'bg-travora-slate/5 hover:bg-travora-slate/10 text-travora-slate'
          }`}
        >
          {plan.cta}
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </motion.div>
  );
}

export default PricingPage;
