import { motion } from 'framer-motion';
import { HeroSection } from '@/sections/HeroSection';
import { ServicesRibbon } from '@/sections/ServicesRibbon';
import { DashboardPreviewSection } from '@/sections/DashboardPreviewSection';
import { OffersSnippet } from '@/sections/OffersSnippet';
import { AIChatSection } from '@/sections/AIChatSection';
import { TestimonialsSection } from '@/sections/TestimonialsSection';
import { CTASection } from '@/sections/CTASection';

export function HomePage() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <HeroSection />
            <ServicesRibbon />
            <DashboardPreviewSection />
            <OffersSnippet />
            <AIChatSection />
            <TestimonialsSection />
            <CTASection />
        </motion.div>
    );
}
