import React from "react";
import Hero from "../components/sections/Hero";
import Stats from "../components/sections/Stats";
import FeaturedProjects from "../components/sections/FeaturedProjects";
import ProcessTimeline from "../components/sections/ProcessTimeline";
import Testimonials from "../components/sections/Testimonials";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { brandInfo } from "../data/data";

const Home = () => {
  return (
    <main>
      <Hero />
      <Stats />
      
      {/* About Preview Section */}
      <section className="py-32 px-6 lg:px-12 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2"
        >
          <div className="relative aspect-[4/5] overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Studio Interior" 
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 flex flex-col items-start"
        >
          <h2 className="text-xs uppercase tracking-[0.3em] text-luxury-green font-medium mb-6">
            The Studio
          </h2>
          <h3 className="text-3xl md:text-5xl font-light text-luxury-dark leading-tight mb-8">
            Redefining the boundaries of modern living spaces.
          </h3>
          <p className="text-luxury-grey font-light leading-relaxed mb-10">
            {brandInfo.description}
          </p>
          <Link 
            to="/about"
            className="uppercase tracking-widest text-sm font-medium text-luxury-dark hover:text-luxury-green transition-colors border-b border-luxury-dark pb-1"
          >
            Discover Our Story
          </Link>
        </motion.div>
      </section>

      <FeaturedProjects />
      <ProcessTimeline />
      <Testimonials />
    </main>
  );
};

export default Home;
