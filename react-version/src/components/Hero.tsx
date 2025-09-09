import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="hero pt-24">
      <div className="container">
        <div className="hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-['Barlow_Condensed'] leading-tight"
          >
            How Confident Are You About Your Admin Privileges? (Be Honest)...
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-300 mb-8 font-['Raleway'] max-w-3xl mx-auto leading-relaxed"
          >
            Stay ahead of emerging threats with our analysis of upcoming cybersecurity trends and practical implementation strategies using Admin By Request's powerful solutions.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <a 
              href="#trends" 
              className="btn-primary inline-flex items-center space-x-2 text-lg px-8 py-4"
            >
              <span>EXPLORE CYBERSECURITY TRENDS</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
