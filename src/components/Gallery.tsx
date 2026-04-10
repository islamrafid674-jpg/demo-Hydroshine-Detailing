import { motion } from 'motion/react';

export function Gallery() {
  const images = [
    {
      url: "https://images.unsplash.com/photo-1600705722908-bab1e61c0b4d?q=80&w=2070&auto=format&fit=crop",
      title: "Paint Correction"
    },
    {
      url: "https://images.unsplash.com/photo-1619682817481-e994891cd1f5?q=80&w=2070&auto=format&fit=crop",
      title: "Ceramic Coating"
    },
    {
      url: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1964&auto=format&fit=crop",
      title: "Showroom Finish"
    },
    {
      url: "https://images.unsplash.com/photo-1552930294-6b595f4c2974?q=80&w=1974&auto=format&fit=crop",
      title: "Deep Gloss"
    }
  ];

  return (
    <section id="gallery" className="py-32 bg-surface relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block uppercase tracking-[0.2em] text-sm text-accent font-medium mb-4"
          >
            The Results
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-heading font-light text-white tracking-tight"
          >
            Flawless Reflections.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative overflow-hidden bg-background ${index % 2 !== 0 ? 'md:mt-16' : ''}`}
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110 opacity-80 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80"></div>
              <div className="absolute bottom-0 left-0 p-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-accent text-xs uppercase tracking-[0.2em] font-medium block mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">Project</span>
                <span className="text-white font-heading font-light text-2xl tracking-wide">{img.title}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
