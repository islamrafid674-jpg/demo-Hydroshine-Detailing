import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { Phone, MapPin, Mail, Clock } from 'lucide-react';

type FormData = {
  name: string;
  phone: string;
  vehicleType: string;
  service: string;
  message: string;
};

export function Contact() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log(data);
    // Handle form submission
    alert("Thank you for your request. We will contact you shortly.");
  };

  return (
    <section id="contact" className="py-32 bg-surface relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block uppercase tracking-[0.2em] text-sm text-accent font-medium mb-6">
              Reservations
            </span>
            <h2 className="text-4xl md:text-6xl font-heading font-light text-white mb-8 tracking-tight">
              Secure Your <br />
              <span className="text-text-secondary">Studio Time.</span>
            </h2>
            <p className="text-text-secondary text-lg mb-16 max-w-md font-light leading-relaxed">
              We accept a limited number of vehicles per month to ensure uncompromising quality. Request your appointment below.
            </p>

            <div className="space-y-10">
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 border border-white/10 flex items-center justify-center shrink-0 transition-colors duration-500 group-hover:border-accent">
                  <Phone className="w-5 h-5 text-white group-hover:text-accent transition-colors duration-500" />
                </div>
                <div>
                  <h4 className="text-white font-heading font-medium text-lg mb-1 tracking-wide">Direct Line</h4>
                  <a href="tel:786-714-3039" className="text-text-secondary hover:text-accent transition-colors text-lg font-light">
                    786-714-3039
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 border border-white/10 flex items-center justify-center shrink-0 transition-colors duration-500 group-hover:border-accent">
                  <MapPin className="w-5 h-5 text-white group-hover:text-accent transition-colors duration-500" />
                </div>
                <div>
                  <h4 className="text-white font-heading font-medium text-lg mb-1 tracking-wide">Studio Location</h4>
                  <p className="text-text-secondary text-lg font-light leading-relaxed">
                    Kendall, FL<br />
                    (Private In-Shop Studio)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 border border-white/10 flex items-center justify-center shrink-0 transition-colors duration-500 group-hover:border-accent">
                  <Clock className="w-5 h-5 text-white group-hover:text-accent transition-colors duration-500" />
                </div>
                <div>
                  <h4 className="text-white font-heading font-medium text-lg mb-1 tracking-wide">Operating Hours</h4>
                  <p className="text-text-secondary text-lg font-light leading-relaxed">
                    Mon - Sat: 9:00 AM - 6:00 PM<br />
                    Sun: Closed
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="bg-background p-10 md:p-14 border border-white/5 relative"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent"></div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative">
                  <input
                    {...register("name", { required: true })}
                    className="peer w-full bg-transparent border-b border-white/20 px-0 py-3 text-white placeholder-transparent focus:outline-none focus:border-accent transition-colors"
                    placeholder="Name"
                    id="name"
                  />
                  <label htmlFor="name" className="absolute left-0 -top-3.5 text-xs text-text-secondary uppercase tracking-widest transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-accent">Name</label>
                  {errors.name && <span className="text-red-500 text-xs mt-2 block">Required</span>}
                </div>
                <div className="relative">
                  <input
                    {...register("phone", { required: true })}
                    className="peer w-full bg-transparent border-b border-white/20 px-0 py-3 text-white placeholder-transparent focus:outline-none focus:border-accent transition-colors"
                    placeholder="Phone"
                    id="phone"
                  />
                  <label htmlFor="phone" className="absolute left-0 -top-3.5 text-xs text-text-secondary uppercase tracking-widest transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-accent">Phone</label>
                  {errors.phone && <span className="text-red-500 text-xs mt-2 block">Required</span>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative">
                  <select
                    {...register("vehicleType", { required: true })}
                    className="w-full bg-transparent border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-accent transition-colors appearance-none"
                  >
                    <option value="" className="bg-surface text-text-secondary">Select Vehicle Type</option>
                    <option value="Sedan" className="bg-surface">Sedan / Coupe</option>
                    <option value="SUV" className="bg-surface">SUV / Crossover</option>
                    <option value="Truck" className="bg-surface">Truck / Large SUV</option>
                  </select>
                  {errors.vehicleType && <span className="text-red-500 text-xs mt-2 block">Required</span>}
                </div>
                <div className="relative">
                  <select
                    {...register("service", { required: true })}
                    className="w-full bg-transparent border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-accent transition-colors appearance-none"
                  >
                    <option value="" className="bg-surface text-text-secondary">Select Service</option>
                    <option value="Paint Correction + Ceramic" className="bg-surface">Paint Correction + Ceramic Coating</option>
                    <option value="Ultimate Reset" className="bg-surface">Ultimate Reset Package</option>
                    <option value="Premium Maintenance" className="bg-surface">Premium Maintenance Package</option>
                    <option value="Other" className="bg-surface">Other / Custom</option>
                  </select>
                  {errors.service && <span className="text-red-500 text-xs mt-2 block">Required</span>}
                </div>
              </div>

              <div className="relative pt-4">
                <textarea
                  {...register("message")}
                  rows={1}
                  className="peer w-full bg-transparent border-b border-white/20 px-0 py-3 text-white placeholder-transparent focus:outline-none focus:border-accent transition-colors resize-none"
                  placeholder="Additional Details"
                  id="message"
                ></textarea>
                <label htmlFor="message" className="absolute left-0 top-0 text-xs text-text-secondary uppercase tracking-widest transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-7 peer-focus:top-0 peer-focus:text-xs peer-focus:text-accent">Additional Details (Optional)</label>
              </div>

              <button
                type="submit"
                className="w-full bg-white text-black uppercase tracking-widest font-semibold py-5 mt-8 transition-all duration-500 hover:bg-accent hover:text-white"
              >
                Submit Request
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
