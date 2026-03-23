import { motion } from 'motion/react';
import { PhoneCall, ArrowRight } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="relative py-24 overflow-hidden bg-primary text-white">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2000&auto=format&fit=crop"
          alt="Construction tools"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-primary/90 mix-blend-multiply"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Ready to Build Your <span className="text-accent">Dream Space?</span>
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Don't wait any longer to start your home improvement project. Contact Peguero Construction today for a free, no-obligation estimate and let's bring your vision to life.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <a
              href="#quote"
              className="group inline-flex justify-center items-center px-8 py-5 text-lg font-bold rounded-sm bg-accent hover:bg-accent-hover text-white transition-all shadow-xl shadow-accent/20 hover:shadow-accent/40 w-full sm:w-auto"
            >
              Get Your Free Estimate Today
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <span className="text-gray-400 font-medium">OR</span>
            <a
              href="tel:+17748473022"
              className="inline-flex justify-center items-center px-8 py-5 text-lg font-bold rounded-sm bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-all backdrop-blur-sm w-full sm:w-auto"
            >
              <PhoneCall className="mr-3 w-5 h-5 text-accent" />
              Call (774) 847-3022
            </a>
          </div>
          
          <p className="mt-8 text-sm text-gray-400 font-medium tracking-wide uppercase">
            Fast Response â¢ Free Estimates â¢ Reliable Service
          </p>
        </motion.div>
      </div>
    </section>
  );
}
