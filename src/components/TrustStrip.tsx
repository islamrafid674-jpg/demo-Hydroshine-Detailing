import { Shield, MapPin, Sparkles } from 'lucide-react';

export function TrustStrip() {
  const items = [
    {
      title: "3–5 Year Ceramic",
      description: "Long-term, durable protection"
    },
    {
      title: "In-Shop Studio",
      description: "Controlled environment in Kendall"
    },
    {
      title: "Premium Results",
      description: "Flawless paint correction"
    }
  ];

  return (
    <section className="bg-background border-b border-white/5 py-16 relative z-20">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-white/5">
          {items.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center pt-12 md:pt-0 first:pt-0 md:px-12 first:pl-0 last:pr-0">
              <h3 className="text-white font-heading font-light text-2xl mb-3 tracking-wide">{item.title}</h3>
              <p className="text-text-secondary text-sm uppercase tracking-[0.15em]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
