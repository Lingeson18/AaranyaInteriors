import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { projects } from "../data/data";
import { PiArrowLeft } from "react-icons/pi";

const ProjectPage = () => {
  const { id } = useParams();
  const project = projects.find(p => p.id === parseInt(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) return <div className="pt-40 text-center text-2xl font-light">Project not found</div>;

  return (
    <main className="pt-32 pb-24 bg-luxury-light">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-12">
        <Link to="/projects" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-luxury-grey hover:text-luxury-dark transition-colors font-medium">
          <PiArrowLeft /> Back to Portfolio
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-20 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl lg:text-7xl font-light text-luxury-dark mb-6"
        >
          {project.title}
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center gap-6 text-sm font-light text-luxury-grey uppercase tracking-widest"
        >
          <span>{project.location}</span>
          <span>&bull;</span>
          <span>{project.year}</span>
        </motion.div>
      </div>

      {/* Hero Image */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="max-w-[1400px] mx-auto px-6 mb-24 h-[60vh] md:h-[80vh]"
      >
        <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
      </motion.div>

      {/* Details & Scope */}
      <div className="max-w-5xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-16 mb-32">
        <div className="md:col-span-2">
          <h3 className="text-sm uppercase tracking-widest text-luxury-green font-medium mb-6">The Challenge</h3>
          <p className="text-xl md:text-2xl font-light text-luxury-grey leading-relaxed">
            {project.description}
          </p>
        </div>
        <div>
          <h3 className="text-sm uppercase tracking-widest text-luxury-green font-medium mb-6">Scope of Work</h3>
          <ul className="flex flex-col gap-4 text-luxury-dark font-light">
            {project.scope.map((item, i) => (
              <li key={i} className="border-b border-luxury-border pb-2">{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {project.images.slice(1).map((img, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.2 }}
            className="aspect-[4/3] overflow-hidden"
          >
            <img src={img} alt={`${project.title} detail ${i}`} className="w-full h-full object-cover" />
          </motion.div>
        ))}
      </div>
    </main>
  );
};

export default ProjectPage;
