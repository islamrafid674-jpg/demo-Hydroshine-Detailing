import { motion } from 'motion/react';
import { Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const mainPackages = [
  {
    name: "The Ultimate Reset Package",
    description: "Exterior Hand Wash & Clay Treatment • 6-Month Gloss Enhancement Ceramic (Blackline VIONYX) • Engine Bay Detail • Deep Full Interior Detail / Steam Clean • Leather Cleaned & Conditioned / Mats & Rubber Cleaned • Door Jambs Cleaned / Wheels Deep Cleaned + Protected",
    variants: [
      { type: "Sedan", price: "$299", time: "3.5h" },
      { type: "SUV", price: "$325", time: "3.5h" },
      { type: "Truck", price: "$350", time: "4.5h" }
    ],
    highlighted: true
  },
  {
    name: "Premium Maintenance Package",
    description: "Deep vacuum, scrub/wipe down of doors, dash windows/cupholders. Door jams cleaned. Vacuum Trunk. Exterior: Scratches free Handwash. Deep clean Wheels, Tire Shine applical. Sio2 paint sealant for months and smoother surface. (Great topper for coated cars)",
    variants: [
      { type: "Sedan", price: "$125", time: "2.5h" },
      { type: "SUV", price: "$150", time: "2h" },
      { type: "Truck", price: "$150", time: "2h" }
    ],
    highlighted: false
  },
  {
    name: "Paint Correction & Ceramic Coating",
    description: "Paint Correction & 5 yr Ceramic Coating. (Varies on condition of paint) Wheels/glass coated aswell. Enhance and protect your vehicle with a flawless finish up to 70% of imperfections removed. We remove swirl marks and imperfections, then lock in a deep gloss with long-lasting ceramic protection.",
    variants: [
      { type: "Sedan", price: "$899", time: "8h" },
      { type: "SUV", price: "$999", time: "8h" },
      { type: "Truck", price: "$1,199", time: "9h" }
    ],
    highlighted: false
  }
];

const addOns = [
  {
    name: "Engine Bay Detail",
    description: "Full engine Bay detail. Degreased and cleaned up. Plastics receive a dressing for protection.",
    variants: [{ type: "Any Vehicle", price: "$50", time: "30m" }]
  },
  {
    name: "Deep Leather Cleaning/Conditioning",
    description: "Leather receives deep cleaning to remove oils/dirt. Then leather conditioner applied to protect it.",
    variants: [
      { type: "Sedan/SUV", price: "$50", time: "30m" },
      { type: "Truck", price: "$59", time: "30m" }
    ]
  },
  {
    name: "Headlight Restoration",
    description: "Bring back your fogged out headlights back to oem. Restore clarity and improve nighttime visibility with our professional headlight restoration service — bringing your headlights back to a like-new finish. Then gets sealed and ceramic coated for long term protection.",
    variants: [{ type: "Any Vehicle", price: "$220", time: "1h" }]
  }
];

export function ServicesPage() {
  return (
    <div className="pt-32 pb-24 bg-background min-h-screen relative z-10">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <span className="inline-block uppercase tracking-[0.2em] text-sm text-accent font-medium mb-4">
            Our Menu
          </span>
          <h1 className="text-4xl md:text-6xl font-heading font-light text-white mb-6 tracking-tight">
            Curated Services.
          </h1>
          <p className="text-text-secondary max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Choose from our premium detailing packages and specialized add-ons to give your vehicle the ultimate care.
          </p>
        </motion.div>

        {/* Main Packages */}
        <div className="space-y-12 mb-32">
          {mainPackages.map((pkg, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`relative border transition-all duration-700 ${pkg.highlighted ? 'bg-surface-light border-white/10' : 'bg-surface border-white/5'}`}
            >
              {pkg.highlighted && (
                <div className="absolute top-0 right-10 -translate-y-1/2 bg-accent text-black px-4 py-1 text-xs font-bold uppercase tracking-widest z-10">
                  Signature
                </div>
              )}
              <div className="p-10 md:p-14 border-b border-white/5">
                <div className="max-w-4xl">
                  <h2 className="text-3xl md:text-4xl font-heading font-light text-white mb-6 tracking-wide">{pkg.name}</h2>
                  <p className="text-text-secondary text-base md:text-lg leading-relaxed font-light">
                    {pkg.description}
                  </p>
                </div>
              </div>
              
              <div className="p-10 md:p-14 bg-background/50">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {pkg.variants.map((variant, vIdx) => (
                    <div key={vIdx} className="border border-white/5 p-8 flex flex-col transition-colors hover:border-white/20">
                      <div className="text-sm font-medium text-text-secondary mb-2 uppercase tracking-widest">{variant.type}</div>
                      <div className="flex items-center gap-2 text-text-secondary text-xs mb-8 uppercase tracking-widest">
                        <Clock className="w-3 h-3" />
                        <span>Est. Time: {variant.time}</span>
                      </div>
                      <div className="text-4xl font-heading font-light text-white mb-8 mt-auto tracking-tight">
                        {variant.price}
                      </div>
                      <Link
                        to="/contact"
                        className="w-full py-4 text-center text-xs uppercase tracking-widest font-semibold transition-all duration-500 bg-white text-black hover:bg-accent hover:text-white"
                      >
                        Select
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Add-ons */}
        <div className="mb-16">
          <div className="text-center mb-16">
            <span className="inline-block uppercase tracking-[0.2em] text-sm text-accent font-medium mb-4">
              Enhancements
            </span>
            <h2 className="text-3xl md:text-5xl font-heading font-light text-white tracking-tight">Specialized Add-Ons</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {addOns.map((addon, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="bg-surface border border-white/5 p-10 flex flex-col transition-colors hover:border-white/20"
              >
                <h3 className="text-2xl font-heading font-light text-white mb-4 tracking-wide">{addon.name}</h3>
                <p className="text-text-secondary text-sm font-light leading-relaxed mb-10 flex-grow">{addon.description}</p>
                
                <div className="space-y-4 border-t border-white/5 pt-8">
                  {addon.variants.map((variant, vIdx) => (
                    <div key={vIdx} className="flex items-center justify-between">
                      <div>
                        <div className="text-xs font-medium text-text-secondary uppercase tracking-widest mb-1">{variant.type}</div>
                        <div className="flex items-center gap-1 text-[10px] text-text-secondary uppercase tracking-widest">
                          <Clock className="w-3 h-3" />
                          <span>{variant.time}</span>
                        </div>
                      </div>
                      <div className="text-right flex items-center gap-6">
                        <div className="text-xl font-heading font-light text-white">{variant.price}</div>
                        <Link
                          to="/contact"
                          className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center transition-all duration-500 hover:border-accent hover:bg-accent hover:text-black text-white text-xs"
                        >
                          +
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
