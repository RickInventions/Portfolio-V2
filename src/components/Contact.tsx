import { motion } from 'framer-motion';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface ContactProps {
  contact: {
    title: string;
    subtitle: string;
    cta: string;
  };
  email: string;
}

export const Contact = ({ contact, email }: ContactProps) => {
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [displayEmail, setDisplayEmail] = useState('[###-CONTACT-SEQUENCE-###]');

  const decryptEmail = () => {
    if (isDecrypting) return;
    
    setIsDecrypting(true);
    const chars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    let currentIndex = 0;
    const iterations = 20;
    
    const interval = setInterval(() => {
      if (currentIndex >= email.length) {
        clearInterval(interval);
        setIsDecrypting(false);
        return;
      }

      setDisplayEmail(prev => {
        const result = email.split('').map((char, index) => {
          if (index < currentIndex) {
            return char;
          }
          if (index === currentIndex) {
            return char;
          }
          return chars[Math.floor(Math.random() * chars.length)];
        }).join('');
        return result;
      });

      currentIndex += 0.5;
    }, 50);
  };

  return (
    <section className="py-32 px-6 bg-[hsl(var(--void-depth))]">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-7xl font-display mb-8">
            {contact.title}
          </h2>
          
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            {contact.subtitle}
          </p>

          <Button
            onClick={() => window.location.href = `mailto:${email}`}
            size="lg"
            className="hero-button stamped font-ui text-lg px-12 py-6 mb-16 transition-all duration-300 hover:-translate-y-1 hover:primary-glow"
          >
            {contact.cta}
          </Button>

          <div className="pt-16 border-t border-muted">
            <p className="text-sm text-muted-foreground mb-4">DIRECT TRANSMISSION</p>
            <motion.button
              onHoverStart={decryptEmail}
              className="font-mono text-lg text-secondary hover:text-primary transition-colors cursor-pointer"
            >
              {displayEmail}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
