import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Cinematic Background Image with Slow Zoom */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/40 to-background z-10" />
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 20, ease: "easeOut" }}
          src="https://wynndetailing.com.au/wp-content/uploads/2024/07/Car-Detailing-A-Comprehensive-Guide-to-Pristine-Perfection.jpg"
          alt="Luxury car detailing"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-20 flex flex-col items-center text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden mb-6"
        >
          <span className="inline-block uppercase tracking-[0.3em] text-xs md:text-sm text-accent font-medium">
            Kendall's Premier Detailing Studio
          </span>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-heading font-light text-white leading-[1.05] mb-8 tracking-tight"
        >
          Pristine Perfection. <br />
          <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-white/40">
            Absolute Control.
          </span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-xl text-text-secondary mb-12 max-w-2xl font-light leading-relaxed"
        >
          High-end paint correction and ceramic coatings. Experience the pinnacle of automotive care in our controlled in-shop studio.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-6 items-center"
        >
          <Link
            to="/contact"
            className="relative overflow-hidden group bg-white text-black px-10 py-4 text-sm uppercase tracking-widest font-semibold transition-all duration-500 hover:bg-accent hover:text-white"
          >
            <span className="relative z-10">Reserve Studio Time</span>
          </Link>
          <Link
            to="/services"
            className="group flex items-center gap-3 px-8 py-4 text-sm uppercase tracking-widest font-medium text-white transition-all duration-500 hover:text-accent"
          >
            <span className="relative">
              Explore Services
              <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-accent transition-all duration-500 group-hover:w-full"></span>
            </span>
          </Link>
        </motion.div>
      </div>
      
      {/* Elegant Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: 80 }}
        transition={{ delay: 1.5, duration: 1.5, ease: "easeInOut" }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
      >
        <div className="w-[1px] h-full bg-gradient-to-b from-white/50 to-transparent" />
      </motion.div>
    </section>
  );
}
