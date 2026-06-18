import React from "react";
import { motion } from "framer-motion";
import { brandInfo } from "../data/data";
import Stats from "../components/sections/Stats";

const About = () => {
  return (
    <main className="pt-32 pb-20">
      {/* Hero Section */}
      <section className="px-6 lg:px-12 max-w-7xl mx-auto mb-24">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl lg:text-7xl font-light text-luxury-dark max-w-4xl leading-tight mb-8"
        >
          Designing spaces that breathe life, clarity, and profound elegance.
        </motion.h1>
      </section>

      {/* Editorial Image Layout */}
      <section className="px-6 lg:px-12 max-w-7xl mx-auto mb-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-8 h-[60vh] overflow-hidden"
          >
            <img 
              src="https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
              alt="Studio Workshop" 
              className="w-full h-full object-cover"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-4 h-[60vh] overflow-hidden hidden md:block"
          >
            <img 
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Design Detail" 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Story & Philosophy */}
      <section className="px-6 lg:px-12 max-w-7xl mx-auto mb-32 flex flex-col md:flex-row gap-16">
        <div className="md:w-1/3">
          <h2 className="text-2xl font-light text-luxury-dark mb-4">Our Philosophy</h2>
          <div className="w-12 h-[1px] bg-luxury-dark"></div>
        </div>
        <div className="md:w-2/3">
          <p className="text-xl md:text-2xl font-light text-luxury-grey leading-relaxed mb-8">
            {brandInfo.description} We believe that true luxury lies in restraint. By stripping away the unnecessary, we allow form, light, and materiality to speak volumes.
          </p>
          <p className="text-luxury-grey font-light leading-relaxed mb-8">
            Founded on the principles of architectural integrity and emotional resonance, Aaranya has spent over a decade crafting environments that are not just visually stunning, but inherently lived-in. Our approach marries raw, honest materials with uncompromising craftsmanship.
          </p>
        </div>
      </section>

      {/* Stats - Reused Component */}
      <Stats />
    </main>
  );
};

export default About;
