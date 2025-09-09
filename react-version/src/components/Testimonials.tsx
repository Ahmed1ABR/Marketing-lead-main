import React from 'react';
import { motion } from 'framer-motion';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container">
        <div className="testimonial-container">
          <motion.img 
            src="/Black Testimonial 3.gif" 
            alt="Customer Testimonial" 
            className="testimonial-gif mx-auto max-w-full h-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          />
        </div>
      </div>
    </section>
  );
};
