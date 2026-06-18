import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { faqs } from "../../data/data";
import { PiPlus, PiMinus } from "react-icons/pi";

const FAQAccordion = () => {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="max-w-3xl mx-auto w-full">
      {faqs.map((faq, index) => (
        <div key={faq.id} className="border-b border-luxury-border">
          <button
            onClick={() => toggle(faq.id)}
            className="w-full flex justify-between items-center py-6 text-left group"
          >
            <span className={`text-lg md:text-xl font-light transition-colors ${openId === faq.id ? 'text-luxury-green' : 'text-luxury-dark group-hover:text-luxury-green'}`}>
              {faq.question}
            </span>
            <span className="text-xl text-luxury-grey">
              {openId === faq.id ? <PiMinus /> : <PiPlus />}
            </span>
          </button>
          <AnimatePresence>
            {openId === faq.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="pb-6 text-luxury-grey font-light leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
};

export default FAQAccordion;
