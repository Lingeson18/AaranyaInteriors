import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { projects } from "../data/data";

const Projects = () => {
  const [filter, setFilter] = useState("All");

  const categories = ["All", ...new Set(projects.map(p => p.category))];

  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <main className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-16 text-center">
        <h1 className="text-4xl md:text-6xl font-light text-luxury-dark mb-6">Portfolio</h1>
        <p className="text-luxury-grey font-light max-w-2xl mx-auto mb-12">
          Explore our curated selection of visionary spaces across residential, commercial, and retail environments.
        </p>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-xs uppercase tracking-widest font-medium transition-colors pb-1 border-b-2 ${
                filter === cat 
                  ? "text-luxury-green border-luxury-green" 
                  : "text-luxury-grey border-transparent hover:text-luxury-dark hover:border-luxury-border"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Masonry Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="group relative overflow-hidden aspect-[3/4] bg-luxury-light"
              >
                <Link to={`/projects/${project.id}`} className="absolute inset-0 block w-full h-full">
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-110"
                    style={{ backgroundImage: `url(${project.image})` }}
                  />
                  <div className="absolute inset-0 bg-black/20 transition-opacity duration-500 group-hover:bg-black/40" />
                  
                  <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 transition-transform duration-500 group-hover:translate-y-0 opacity-0 group-hover:opacity-100">
                    <span className="text-white/80 text-xs uppercase tracking-widest mb-2 block">
                      {project.category}
                    </span>
                    <h3 className="text-2xl text-white font-light">
                      {project.title}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </main>
  );
};

export default Projects;
