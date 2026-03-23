import { motion } from 'motion/react';
import { ShieldCheck, Clock, ThumbsUp, Wrench, BadgeDollarSign, Users } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      title: "Experienced Team",
      description: "Decades of combined experience in residential and commercial construction.",
      icon: <Users className="w-6 h-6 text-white" />
    },
    {
      title: "Quality Workmanship",
      description: "We use premium materials and proven techniques for lasting results.",
      icon: <Wrench className="w-6 h-6 text-white" />
    },
    {
      title: "Honest Pricing",
      description: "Transparent quotes with no hidden fees or surprise charges.",
      icon: <BadgeDollarSign className="w-6 h-6 text-white" />
    },
    {
      title: "Dependable Timelines",
      description: "We respect your time and stick to agreed-upon project schedules.",
      icon: <Clock className="w-6 h-6 text-white" />
    },
    {
      title: "Attention to Detail",
      description: "Meticulous planning and execution from foundation to finishing touches.",
      icon: <ShieldCheck className="w-6 h-6 text-white" />
    },
    {
      title: "Customer Satisfaction",
      description: "Your vision is our priority. We communicate clearly every step of the way.",
      icon: <ThumbsUp className="w-6 h-6 text-white" />
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-6">
              Why Peguero Construction?
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Choosing the right contractor is crucial for your home improvement project. We've built our reputation on trust, reliability, and superior craftsmanship. Here's what sets us apart from the rest.
            </p>
            
            <div className="space-y-6">
              {reasons.map((reason, index) => (
                <div key={index} className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center shadow-md">
                      {reason.icon}
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-xl font-bold text-primary mb-1">{reason.title}</h4>
                    <p className="text-gray-600">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-10">
              <a
                href="#quote"
                className="inline-flex justify-center items-center px-8 py-4 text-lg font-bold rounded-sm bg-primary hover:bg-slate-800 text-white transition-all shadow-lg"
              >
                Request a Free Estimate
              </a>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=1000&auto=format&fit=crop"
                alt="Construction team working together"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 p-8 text-white">
                <div className="bg-accent text-white font-bold text-4xl inline-block px-4 py-2 rounded-sm mb-4">
                  15+
                </div>
                <h3 className="font-heading text-2xl font-bold mb-2">Years of Excellence</h3>
                <p className="text-gray-200">Delivering premium construction services to our local community.</p>
              </div>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -top-6 -right-6 bg-white p-4 rounded-xl shadow-xl border border-gray-100 hidden md:block">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="font-bold text-primary">Fully Licensed</p>
                  <p className="text-sm text-gray-500">& Insured</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
