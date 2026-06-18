import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { projects } from "../../data/data";

const FeaturedProjects = () => {
  const featured = projects.slice(0, 3); // take top 3

  return (
    <section className="py-32 px-6 lg:px-12 max-w-7xl mx-auto bg-luxury-light">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div>
          <h2 className="text-3xl md:text-5xl font-light text-luxury-dark mb-4">Selected Works</h2>
          <p className="text-luxury-grey font-light max-w-md">
            A curated selection of our most iconic spaces, where form meets function in perfect harmony.
          </p>
        </div>
        <Link 
          to="/projects" 
          className="uppercase tracking-widest text-sm font-medium text-luxury-dark hover:text-luxury-green transition-colors border-b border-luxury-dark pb-1 inline-block"
        >
          View All Projects
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {featured.map((project, index) => {
          // Create an asymmetrical masonry layout
          const isLarge = index === 0;
          const colSpan = isLarge ? "md:col-span-12" : "md:col-span-6";
          const heightClass = isLarge ? "h-[60vh] md:h-[80vh]" : "h-[50vh] md:h-[60vh]";

          return (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`group relative overflow-hidden ${colSpan} ${heightClass}`}
            >
              <Link to={`/projects/${project.id}`} className="absolute inset-0 block w-full h-full">
                <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
                  style={{ backgroundImage: `url(${project.image})` }}
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-4 transform translate-y-4 transition-transform duration-500 group-hover:translate-y-0">
                  <div>
                    <span className="text-white/70 text-xs uppercase tracking-widest mb-3 block">
                      {project.category}
                    </span>
                    <h3 className="text-3xl md:text-4xl text-white font-light">
                      {project.title}
                    </h3>
                  </div>
                  <span className="text-white/80 font-light text-sm uppercase tracking-wider hidden md:inline-block">
                    View Project &rarr;
                  </span>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default FeaturedProjects;
