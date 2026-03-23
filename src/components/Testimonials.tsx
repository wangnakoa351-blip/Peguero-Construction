import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      id: 1,
      name: "Sarah Jenkins",
      role: "Homeowner",
      text: "Peguero Construction completely transformed our outdated kitchen. Their team was professional, clean, and finished the project ahead of schedule. The craftsmanship is outstanding.",
      rating: 5
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      role: "Property Investor",
      text: "I've worked with many contractors, but Peguero is by far the most reliable. Honest pricing, excellent communication, and they truly care about the final result. Highly recommended.",
      rating: 5
    },
    {
      id: 3,
      name: "Emily Thompson",
      role: "Homeowner",
      text: "We hired them for a full bathroom remodel and new roofing. They handled everything seamlessly. The crew was respectful of our home and the quality of work speaks for itself.",
      rating: 5
    }
  ];

  return (
    <section id="reviews" className="py-24 bg-primary text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M0 40L40 0H20L0 20M40 40V20L20 40" stroke="currentColor" strokeWidth="2" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Trusted by Local Homeowners
          </h2>
          <p className="text-lg text-gray-300">
            Don't just take our word for it. See what our satisfied clients have to say about our reliability, craftsmanship, and professionalism.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-slate-700 relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-accent/20" />
              <div className="flex mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-accent fill-accent" />
                ))}
              </div>
              <p className="text-gray-300 italic mb-6 leading-relaxed relative z-10">
                "{review.text}"
              </p>
              <div className="mt-auto">
                <h4 className="font-heading font-bold text-lg">{review.name}</h4>
                <p className="text-sm text-gray-400">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center justify-center p-1 rounded-full bg-slate-800 border border-slate-700">
            <div className="flex -space-x-2 mr-4 pl-2">
              <img className="w-10 h-10 rounded-full border-2 border-slate-800" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Avatar" referrerPolicy="no-referrer" />
              <img className="w-10 h-10 rounded-full border-2 border-slate-800" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80" alt="Avatar" referrerPolicy="no-referrer" />
              <img className="w-10 h-10 rounded-full border-2 border-slate-800" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" alt="Avatar" referrerPolicy="no-referrer" />
              <div className="w-10 h-10 rounded-full border-2 border-slate-800 bg-slate-700 flex items-center justify-center text-xs font-bold">+50</div>
            </div>
            <div className="pr-4 text-sm font-medium text-gray-300">
              Join our happy customers
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
