import React from "react";
import { motion } from "framer-motion";
import { stats } from "../../data/data";

const Stats = () => {
  return (
    <section className="bg-luxury-green py-24 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center md:text-left divide-x-0 md:divide-x divide-white/20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div 
                key={stat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="flex flex-col items-center md:items-start md:pl-12 first:pl-0"
              >
                <Icon className="text-4xl text-white/50 mb-6" />
                <h4 className="text-5xl md:text-6xl font-light mb-2">{stat.value}</h4>
                <p className="text-white/60 uppercase tracking-widest text-xs">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;
