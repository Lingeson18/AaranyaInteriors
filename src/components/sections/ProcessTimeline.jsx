import React from "react";
import { motion } from "framer-motion";
import { processTimeline } from "../../data/data";

const ProcessTimeline = () => {
  return (
    <section className="py-32 px-6 lg:px-12 max-w-7xl mx-auto">
      <div className="text-center mb-20 max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-light text-luxury-dark mb-6">Our Approach</h2>
        <p className="text-luxury-grey font-light">
          A meticulous and refined methodology ensuring every project transcends expectations, from the initial concept to the final, perfect detail.
        </p>
      </div>

      <div className="relative">
        {/* Connecting Line */}
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-luxury-border hidden lg:block -translate-y-1/2 z-0"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 relative z-10">
          {processTimeline.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-20 h-20 rounded-full bg-white border border-luxury-border flex items-center justify-center mb-6 shadow-sm transition-transform duration-500 group-hover:scale-110 group-hover:border-luxury-green">
                  <Icon className="text-2xl text-luxury-dark group-hover:text-luxury-green transition-colors" />
                </div>
                <div className="text-luxury-green text-xs font-medium uppercase tracking-widest mb-3">
                  Phase 0{index + 1}
                </div>
                <h3 className="text-xl font-light text-luxury-dark mb-3">{step.title}</h3>
                <p className="text-luxury-grey text-sm font-light leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;
