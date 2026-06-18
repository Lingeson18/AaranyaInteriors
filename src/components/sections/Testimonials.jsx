import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { testimonials } from "../../data/data";
import { PiCaretLeft, PiCaretRight } from "react-icons/pi";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="bg-[#EFEFEF] py-32">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-xs uppercase tracking-widest text-luxury-grey mb-16 font-medium">
          Client Perspectives
        </h2>

        <div className="relative min-h-[250px] md:min-h-[200px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="absolute w-full"
            >
              <p className="text-2xl md:text-4xl font-light text-luxury-dark leading-snug mb-10 italic">
                "{testimonials[currentIndex].quote}"
              </p>
              <div>
                <h4 className="text-sm font-medium uppercase tracking-widest text-luxury-dark">
                  {testimonials[currentIndex].author}
                </h4>
                <p className="text-luxury-grey text-xs mt-1">
                  {testimonials[currentIndex].role}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-4 mt-12">
          <button 
            onClick={handlePrev}
            className="w-12 h-12 rounded-full border border-luxury-border flex items-center justify-center text-luxury-dark hover:bg-luxury-dark hover:text-white transition-colors"
          >
            <PiCaretLeft />
          </button>
          <button 
            onClick={handleNext}
            className="w-12 h-12 rounded-full border border-luxury-border flex items-center justify-center text-luxury-dark hover:bg-luxury-dark hover:text-white transition-colors"
          >
            <PiCaretRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
