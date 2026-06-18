import React from "react";
import { motion } from "framer-motion";
import { services } from "../data/data";

const Services = () => {
  return (
    <main className="pt-32 pb-24 bg-luxury-light">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-20 text-center">
        <h1 className="text-4xl md:text-6xl font-light text-luxury-dark mb-6">Our Expertise</h1>
        <p className="text-luxury-grey font-light max-w-2xl mx-auto">
          Comprehensive design solutions tailored to elevate your spatial experience, merging aesthetic brilliance with unparalleled functionality.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-10 group hover:-translate-y-2 transition-transform duration-500 shadow-sm hover:shadow-xl"
              >
                <div className="w-16 h-16 rounded-full bg-luxury-light flex items-center justify-center mb-8 group-hover:bg-luxury-green transition-colors duration-500">
                  <Icon className="text-2xl text-luxury-dark group-hover:text-white transition-colors duration-500" />
                </div>
                <h3 className="text-2xl font-light text-luxury-dark mb-4">{service.title}</h3>
                <p className="text-luxury-grey font-light leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </main>
  );
};

export default Services;
