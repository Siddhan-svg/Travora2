import { motion } from 'framer-motion';

const testimonials = [
  {
    quote:
      'Travora kept us under budget without feeling restrictive. The AI suggestions were spot on!',
    name: 'Maya & Jon',
    location: 'Bali, Indonesia',
  },
  {
    quote: 'The AI agent rebooked our train while we were at dinner. It felt like magic.',
    name: 'Sofia R.',
    location: 'Swiss Alps',
  },
  {
    quote: 'Finally, a travel app that feels calm. No more spreadsheet stress for our trips.',
    name: 'Leo T.',
    location: 'Lisbon, Portugal',
  },
];

const collageImages = [
  {
    src: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&h=400&fit=crop',
    alt: 'Travel shoreline',
  },
  {
    src: 'https://images.unsplash.com/photo-1518732714860-b62714ce0c59?w=600&h=400&fit=crop',
    alt: 'Mountain stay',
  },
  {
    src: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop',
    alt: 'City escape',
  },
  {
    src: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&h=400&fit=crop',
    alt: 'Traveler view',
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-32 bg-gradient-mesh">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-travora-green/10 text-travora-green text-sm font-medium">
            Testimonials
          </span>
          <h2 className="text-3xl lg:text-5xl font-serif font-bold text-travora-slate mt-6">
            Traveler Stories
          </h2>
        </motion.div>

        <div className="mt-12 grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
          <div className="grid sm:grid-cols-2 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 rounded-3xl text-left"
              >
                <p className="text-travora-slate/80">"{testimonial.quote}"</p>
                <strong className="block mt-4 text-travora-slate">{testimonial.name}</strong>
                <span className="text-sm text-travora-slate/50">{testimonial.location}</span>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {collageImages.map((image) => (
              <motion.div
                key={image.alt}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="overflow-hidden rounded-3xl shadow-lg"
              >
                <img src={image.src} alt={image.alt} className="h-full w-full object-cover" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
