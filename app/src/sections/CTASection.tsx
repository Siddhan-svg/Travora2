import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CTASection() {
    const { setCurrentPage, setShowOnboarding, isAuthenticated } = useStore();

    const handleGetStarted = () => {
        if (isAuthenticated) {
            setShowOnboarding(true);
        } else {
            setCurrentPage('signup');
        }
    };

    return (
        <section className="py-20 lg:py-32 bg-gradient-mesh">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="glass-card rounded-3xl p-12 lg:p-20 text-center relative overflow-hidden"
                >
                    {/* Background Decoration */}
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-travora-green/10 blur-3xl" />
                        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-travora-sage/20 blur-3xl" />
                    </div>

                    <div className="relative">
                        <motion.div
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, type: 'spring' }}
                            className="w-20 h-20 rounded-2xl bg-gradient-to-br from-travora-green to-travora-forest flex items-center justify-center mx-auto mb-8 shadow-glow-lg"
                        >
                            <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </motion.div>

                        <h2 className="text-3xl lg:text-5xl font-serif font-bold text-travora-slate mb-6">
                            Ready to Start Your
                            <span className="text-travora-green"> Adventure?</span>
                        </h2>

                        <p className="text-lg text-travora-slate/70 max-w-2xl mx-auto mb-8">
                            Join millions of travelers who trust Travora to plan their perfect trips.
                            Start for free today.
                        </p>

                        <Button
                            onClick={handleGetStarted}
                            size="lg"
                            className="bg-travora-green hover:bg-travora-forest text-white px-8 py-6 text-lg rounded-2xl shadow-glow magnetic-btn group"
                        >
                            Get Started for Free
                            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
