import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export function Packages() {
  const packages = [
    {
      name: "Premium Maintenance",
      description: "A thorough refresh to maintain your vehicle's pristine condition.",
      price: "From $125",
      highlighted: false
    },
    {
      name: "Ultimate Reset",
      description: "Comprehensive detailing to restore that showroom feeling.",
      price: "From $299",
      highlighted: false
    },
    {
      name: "Paint Correction + Ceramic",
      description: "The ultimate protection and gloss enhancement for your investment.",
      price: "From $899",
      highlighted: true
    }
  ];

  return (
    <section id="services" className="py-32 bg-background relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block uppercase tracking-[0.2em] text-sm text-accent font-medium mb-4"
            >
              Our Services
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-heading font-light text-white tracking-tight"
            >
              Curated Detailing <br />
              <span className="text-text-secondary">Experiences.</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link to="/services" className="group flex items-center gap-3 text-sm uppercase tracking-[0.15em] font-medium text-white transition-colors hover:text-accent">
              View Full Menu
              <span className="w-8 h-[1px] bg-white transition-all duration-300 group-hover:w-12 group-hover:bg-accent"></span>
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative p-10 md:p-12 border transition-all duration-700 hover:-translate-y-2 flex flex-col ${
                pkg.highlighted 
                  ? 'bg-surface-light border-white/10 hover:border-accent/50' 
                  : 'bg-surface border-white/5 hover:border-white/20'
              }`}
            >
              {pkg.highlighted && (
                <div className="absolute top-0 right-10 -translate-y-1/2 bg-accent text-black px-4 py-1 text-xs font-bold uppercase tracking-widest">
                  Signature
                </div>
              )}
              
              <div className="mb-12">
                <h3 className="text-3xl font-heading font-light text-white mb-4 tracking-wide group-hover:text-accent transition-colors duration-500">{pkg.name}</h3>
                <p className="text-text-secondary text-sm leading-relaxed font-light">{pkg.description}</p>
              </div>

              <div className="mt-auto pt-8 border-t border-white/10 flex items-center justify-between">
                <div className="text-xl font-heading text-white">{pkg.price}</div>
                <Link
                  to="/services"
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-black text-white"
                >
                  →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
