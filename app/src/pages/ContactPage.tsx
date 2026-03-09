import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Clock,
  MessageSquare,
  Check,
  Linkedin,
  Twitter,
  Instagram,
  Facebook
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@travora.com',
    description: 'We reply within 24 hours',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+1 (555) 123-4567',
    description: 'Mon-Fri 9am-6pm EST',
  },
  {
    icon: MapPin,
    label: 'Office',
    value: '123 Travel Street, San Francisco',
    description: 'Come say hello!',
  },
  {
    icon: Clock,
    label: 'Support Hours',
    value: '24/7 Online Support',
    description: 'Always here to help',
  },
];

const socialLinks = [
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Facebook, label: 'Facebook', href: '#' },
];

// 3D Globe Component
function Globe() {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  // Create a simple globe with wireframe
  return (
    <group ref={groupRef}>
      {/* Main Sphere */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshStandardMaterial
          color="#1a6b44"
          metalness={0.3}
          roughness={0.7}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Wireframe Overlay */}
      <mesh>
        <sphereGeometry args={[2.01, 32, 32]} />
        <meshBasicMaterial
          color="#2db16e"
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Atmosphere Glow */}
      <mesh>
        <sphereGeometry args={[2.3, 32, 32]} />
        <meshBasicMaterial
          color="#2db16e"
          transparent
          opacity={0.1}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Location Markers */}
      {[
        { lat: 37.7749, lon: -122.4194 }, // San Francisco
        { lat: 40.7128, lon: -74.0060 },  // New York
        { lat: 51.5074, lon: -0.1278 },   // London
        { lat: 35.6762, lon: 139.6503 },  // Tokyo
        { lat: -33.8688, lon: 151.2093 }, // Sydney
        { lat: 48.8566, lon: 2.3522 },    // Paris
      ].map((loc, i) => {
        const phi = (90 - loc.lat) * (Math.PI / 180);
        const theta = (loc.lon + 180) * (Math.PI / 180);
        const x = -(2.1 * Math.sin(phi) * Math.cos(theta));
        const z = 2.1 * Math.sin(phi) * Math.sin(theta);
        const y = 2.1 * Math.cos(phi);

        return (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshBasicMaterial color="#2db16e" />
          </mesh>
        );
      })}
    </group>
  );
}

// 3D Scene
function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#2db16e" />
      <Globe />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.5}
      />
    </>
  );
}

export function ContactPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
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
          <h1 className="text-4xl lg:text-6xl font-serif font-bold text-travora-slate mb-6">
            Get in <span className="text-travora-green">Touch</span>
          </h1>
          <p className="text-lg text-travora-slate/70">
            Have a question or want to work together? We'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-card rounded-3xl p-8">
              <h2 className="text-2xl font-serif font-bold text-travora-slate mb-6">
                Send us a Message
              </h2>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 rounded-full bg-travora-green flex items-center justify-center mx-auto mb-6 shadow-glow">
                    <Check className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-travora-slate mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-travora-slate/70">
                    We'll get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-travora-slate mb-2">
                        Your Name
                      </label>
                      <Input
                        type="text"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="glass-input"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-travora-slate mb-2">
                        Email Address
                      </label>
                      <Input
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="glass-input"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-travora-slate mb-2">
                      Subject
                    </label>
                    <Input
                      type="text"
                      placeholder="How can we help?"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="glass-input"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-travora-slate mb-2">
                      Message
                    </label>
                    <Textarea
                      placeholder="Tell us more about your inquiry..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="glass-input min-h-[150px] resize-none"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-travora-green hover:bg-travora-forest text-white shadow-glow magnetic-btn"
                  >
                    Send Message
                    <Send className="w-4 h-4 ml-2" />
                  </Button>
                </form>
              )}
            </div>

            {/* Contact Info Cards */}
            <div className="grid sm:grid-cols-2 gap-4 mt-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="glass-card p-4 rounded-2xl flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-travora-green/10 flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-5 h-5 text-travora-green" />
                  </div>
                  <div>
                    <p className="text-xs text-travora-slate/60 uppercase tracking-wider">
                      {info.label}
                    </p>
                    <p className="font-medium text-travora-slate">{info.value}</p>
                    <p className="text-xs text-travora-slate/60">{info.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* 3D Globe */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative h-[500px] lg:h-[600px]"
          >
            <div className="absolute inset-0 glass-card rounded-3xl overflow-hidden">
              <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
                <Scene />
              </Canvas>
            </div>

            {/* Overlay Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
              className="absolute bottom-6 left-6 right-6 glass-card rounded-2xl p-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-travora-slate">Global Presence</p>
                  <p className="text-xs text-travora-slate/60">Serving travelers in 150+ countries</p>
                </div>
                <div className="flex gap-2">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 rounded-xl bg-travora-green/10 flex items-center justify-center hover:bg-travora-green/20 transition-colors"
                    >
                      <social.icon className="w-5 h-5 text-travora-green" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-travora-slate mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-travora-slate/70">
              Quick answers to common questions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                q: 'How do I get started with Travora?',
                a: 'Simply sign up for a free account and start exploring. Our AI will guide you through creating your first trip.',
              },
              {
                q: 'Can I cancel my subscription anytime?',
                a: 'Yes, you can cancel your subscription at any time. Your access will continue until the end of your billing period.',
              },
              {
                q: 'Is my data secure?',
                a: 'Absolutely. We use bank-level encryption and never share your personal information with third parties.',
              },
              {
                q: 'Do you offer refunds?',
                a: 'Yes, we offer a 30-day money-back guarantee for all paid plans.',
              },
              {
                q: 'Can I use Travora for business travel?',
                a: 'Yes! Our Enterprise plan is designed specifically for businesses with features like multi-user accounts and expense reporting.',
              },
              {
                q: 'How accurate is the AI recommendations?',
                a: 'Our AI is trained on millions of travel data points and continuously learns from user feedback to improve recommendations.',
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 rounded-2xl"
              >
                <div className="flex items-start gap-3">
                  <MessageSquare className="w-5 h-5 text-travora-green flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-travora-slate mb-2">{faq.q}</h3>
                    <p className="text-sm text-travora-slate/70">{faq.a}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default ContactPage;
