import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle, ShieldCheck, Clock } from 'lucide-react';

export default function Hero() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you! We will contact you shortly.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2000&auto=format&fit=crop"
          alt="Construction site"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-primary/80 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 text-white"
          >
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-accent/20 border border-accent/30 text-accent font-semibold text-sm mb-6">
              <ShieldCheck className="w-4 h-4 mr-2" />
              Licensed, Bonded & Insured
            </div>
            <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Build Your Dream Space With <span className="text-accent">Confidence</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
              Peguero Construction delivers top-tier remodeling and general construction services. From custom kitchens to full home renovations, we bring quality craftsmanship to every project.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="#quote"
                className="inline-flex justify-center items-center px-8 py-4 text-lg font-bold rounded-sm bg-accent hover:bg-accent-hover text-white transition-all shadow-xl shadow-accent/20 hover:shadow-accent/40 hover:-translate-y-1"
              >
                Get Free Estimate
              </a>
              <a
                href="tel:+17748473022"
                className="inline-flex justify-center items-center px-8 py-4 text-lg font-bold rounded-sm bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-all backdrop-blur-sm"
              >
                Call Now: (774) 847-3022
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-white/10">
              <div className="flex items-center text-gray-300">
                <CheckCircle className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                <span className="font-medium">Quality Workmanship</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Clock className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                <span className="font-medium">On-Time Completion</span>
              </div>
              <div className="flex items-center text-gray-300">
                <ShieldCheck className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                <span className="font-medium">Honest Pricing</span>
              </div>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
            id="quote"
          >
            <div className="bg-white rounded-xl shadow-2xl p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-accent"></div>
              <h3 className="font-heading text-3xl font-bold text-primary mb-2">Request a Quote</h3>
              <p className="text-gray-600 mb-6">Fill out the form below and we'll get back to you within 24 hours.</p>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                      placeholder="(555) 000-0000"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">Service Needed *</label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:ring-2 focus:ring-accent focus:border-accent transition-colors bg-white"
                  >
                    <option value="" disabled>Select a service...</option>
                    <option value="kitchen">Kitchen Remodeling</option>
                    <option value="bathroom">Bathroom Remodeling</option>
                    <option value="roofing">Roofing & Siding</option>
                    <option value="masonry">Masonry & Concrete</option>
                    <option value="general">General Construction</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Project Details</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:ring-2 focus:ring-accent focus:border-accent transition-colors resize-none"
                    placeholder="Tell us a bit about your project..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-slate-800 text-white font-bold py-4 rounded-sm transition-colors text-lg mt-2"
                >
                  Request My Free Estimate
                </button>
                <p className="text-xs text-center text-gray-500 mt-4 flex items-center justify-center">
                  <ShieldCheck className="w-3 h-3 mr-1" /> Your information is secure and confidential.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
