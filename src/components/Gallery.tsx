import { motion } from 'motion/react';

export default function Gallery() {
  const projects = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop",
      title: "Modern Kitchen Remodel",
      category: "Kitchens"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop",
      title: "Luxury Bathroom Renovation",
      category: "Bathrooms"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1000&auto=format&fit=crop",
      title: "Custom Hardwood Flooring",
      category: "Interiors"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=1000&auto=format&fit=crop",
      title: "Exterior Siding & Roofing",
      category: "Exteriors"
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1000&auto=format&fit=crop",
      title: "Open Concept Living Area",
      category: "General Construction"
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?q=80&w=1000&auto=format&fit=crop",
      title: "Custom Patio & Masonry",
      category: "Outdoor Spaces"
    }
  ];

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-6">
            Our Recent Projects
          </h2>
          <p className="text-lg text-gray-600">
            Browse through our portfolio to see the quality and attention to detail we bring to every home improvement project.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer shadow-md"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {project.category}
                </span>
                <h3 className="text-white font-heading text-2xl font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                  {project.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="#quote"
            className="inline-flex justify-center items-center px-8 py-4 text-lg font-bold rounded-sm bg-primary hover:bg-slate-800 text-white transition-all shadow-lg"
          >
            Start Your Project Today
          </a>
        </div>
      </div>
    </section>
  );
}
