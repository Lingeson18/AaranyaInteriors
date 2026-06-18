import React from "react";
import { motion } from "framer-motion";
import FAQAccordion from "../components/ui/FAQAccordion";
import { brandInfo } from "../data/data";

const ContactUs = () => {
  return (
    <main className="pt-32 pb-24 bg-luxury-light">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-20 text-center">
        <h1 className="text-4xl md:text-6xl font-light text-luxury-dark mb-6">Start a Dialogue</h1>
        <p className="text-luxury-grey font-light max-w-2xl mx-auto">
          Whether you have a clear vision or are seeking inspiration, we invite you to discuss your next project with our design team.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32">
        {/* Contact Info */}
        <div>
          <h2 className="text-2xl font-light text-luxury-dark mb-10">Studio Information</h2>
          <div className="flex flex-col gap-8 mb-12">
            <div>
              <h4 className="text-xs uppercase tracking-widest font-medium text-luxury-grey mb-2">Address</h4>
              <p className="text-luxury-dark font-light text-lg">{brandInfo.address}</p>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-widest font-medium text-luxury-grey mb-2">Inquiries</h4>
              <p className="text-luxury-dark font-light text-lg">{brandInfo.email}</p>
              <p className="text-luxury-dark font-light text-lg">{brandInfo.phone}</p>
            </div>
          </div>
          
          <div className="w-full h-64 bg-luxury-border">
            {/* Map Placeholder */}
            <iframe
              title="Studio Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124408.06450623253!2d80.1256372565691!3d13.04781440263659!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea4f7d3361%3A0x6e61a70b6863d433!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1688647045167!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(1) opacity(0.8)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* Form */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white p-10 md:p-14 shadow-sm"
        >
          <h2 className="text-2xl font-light text-luxury-dark mb-10">Send a Message</h2>
          <form className="flex flex-col gap-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest font-medium text-luxury-grey">First Name</label>
                <input type="text" className="border-b border-luxury-border py-2 bg-transparent focus:outline-none focus:border-luxury-green transition-colors text-luxury-dark font-light" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest font-medium text-luxury-grey">Last Name</label>
                <input type="text" className="border-b border-luxury-border py-2 bg-transparent focus:outline-none focus:border-luxury-green transition-colors text-luxury-dark font-light" />
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest font-medium text-luxury-grey">Email Address</label>
              <input type="email" className="border-b border-luxury-border py-2 bg-transparent focus:outline-none focus:border-luxury-green transition-colors text-luxury-dark font-light" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest font-medium text-luxury-grey">Message</label>
              <textarea rows="4" className="border-b border-luxury-border py-2 bg-transparent focus:outline-none focus:border-luxury-green transition-colors text-luxury-dark font-light resize-none"></textarea>
            </div>

            <button type="button" className="uppercase tracking-widest text-xs font-medium text-white bg-luxury-dark hover:bg-luxury-green py-4 transition-colors duration-500 mt-4">
              Submit Inquiry
            </button>
          </form>
        </motion.div>
      </div>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-6 lg:px-12">
        <h2 className="text-3xl font-light text-center text-luxury-dark mb-16">Frequently Asked Questions</h2>
        <FAQAccordion />
      </section>
    </main>
  );
};

export default ContactUs;
