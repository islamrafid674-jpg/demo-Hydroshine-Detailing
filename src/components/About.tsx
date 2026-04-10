import { motion } from 'motion/react';

export function About() {
  return (
    <section id="about" className="py-32 bg-background relative border-y border-white/5">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block uppercase tracking-[0.2em] text-sm text-accent font-medium mb-6">
              The Studio
            </span>
            <h2 className="text-4xl md:text-6xl font-heading font-light text-white mb-10 tracking-tight leading-[1.1]">
              Precision.<br />
              <span className="text-text-secondary">Without Compromise.</span>
            </h2>
            <div className="w-12 h-[1px] bg-accent mb-10" />
            <p className="text-text-secondary text-lg md:text-xl leading-relaxed mb-12 font-light">
              Hydroshine Detailing is a premium detailing studio located in Kendall, specializing in paint correction and ceramic coatings. We deliver high-end results with precision and care, ensuring your vehicle receives the ultimate protection and a flawless finish.
            </p>
            <div className="flex items-center gap-6">
              <div className="flex -space-x-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-14 h-14 rounded-full border-2 border-background bg-surface-light overflow-hidden">
                    <img 
                      src={`https://i.pravatar.cc/150?img=${i + 10}`} 
                      alt="Client" 
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
              <div className="text-sm text-text-secondary uppercase tracking-widest">
                <span className="text-white font-medium block mb-1">5.0 ★★★★★</span>
                Trusted by Kendall's Elite
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="aspect-[3/4] overflow-hidden relative z-10">
              <img
                src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=2070&auto=format&fit=crop"
                alt="Detailing Studio"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-10 -right-10 w-full h-full border border-white/10 z-0" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
