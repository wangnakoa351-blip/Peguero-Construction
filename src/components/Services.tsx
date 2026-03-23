import { motion } from 'motion/react';
import { Hammer, PaintRoller, Home, Wrench, BrickWall, Ruler } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: 'Kitchen Remodeling',
      description: 'Transform your kitchen with custom cabinetry, modern countertops, and efficient layouts designed for your lifestyle.',
      icon: <Hammer className="w-8 h-8 text-accent" />,
    },
    {
      title: 'Bathroom Remodeling',
      description: 'Create a spa-like retreat with our premium bathroom renovation services, from walk-in showers to custom vanities.',
      icon: <PaintRoller className="w-8 h-8 text-accent" />,
    },
    {
      title: 'Roofing & Siding',
      description: 'Protect your home with durable, high-quality roofing and siding installations that enhance curb appeal.',
      icon: <Home className="w-8 h-8 text-accent" />,
    },
    {
      title: 'Masonry & Concrete',
      description: 'Expert masonry work including patios, walkways, retaining walls, and custom stonework built to last.',
      icon: <BrickWall className="w-8 h-8 text-accent" />,
    },
    {
      title: 'General Construction',
      description: 'From room additions to full home renovations, we handle every aspect of your construction project.',
      icon: <Wrench className="w-8 h-8 text-accent" />,
    },
    {
      title: 'Custom Carpentry',
      description: 'Precision carpentry services for built-ins, trim work, decks, and structural framing.',
      icon: <Ruler className="w-8 h-8 text-accent" />,
    },
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-6">
            Expert Solutions & Quality Craftsmanship
          </h2>
          <p className="text-lg text-gray-600">
            At Peguero Construction, we specialize in a wide range of home improvement services. Our experienced team is dedicated to bringing your vision to life with precision and care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-accent/20 transition-all group"
            >
              <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                {service.icon}
              </div>
              <h3 className="font-heading text-2xl font-bold text-primary mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                {service.description}
              </p>
              <a href="#quote" className="inline-flex items-center text-accent font-semibold hover:text-accent-hover transition-colors">
                Learn More <span className="ml-2">&rarr;</span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
