import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Gift, Mail, Calendar, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: "01",
    title: "Curated Surprises",
    description: "Bespoke gift curation and surprise planning tailored to your unique love story.",
    icon: <Gift className="w-6 h-6" />,
  },
  {
    id: "02",
    title: "Digital Love Letters",
    description: "Modern messaging experiences that capture the timeless essence of romance.",
    icon: <Mail className="w-6 h-6" />,
  },
  {
    id: "03",
    title: "Memory Makers",
    description: "Exclusive event planning for anniversaries, proposals, and intimate dates.",
    icon: <Calendar className="w-6 h-6" />,
  }
];

const Services = () => {
  const listRef = useRef<HTMLDivElement>(null);

  return (
    <section id="services" className="py-24 sm:py-32 bg-white dark:bg-[#1a1012] relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Minimal Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b border-black/10 dark:border-white/10 pb-8">
          <div>
            <span className="text-[#ff8ba7] font-medium tracking-widest text-xs uppercase mb-2 block">Our Expertise</span>
            <h2 className="text-4xl md:text-6xl font-['Petrona'] text-[#33272a] dark:text-white font-light">
              Services
            </h2>
          </div>
          <p className="text-[#33272a]/60 dark:text-white/60 max-w-md text-right mt-4 md:mt-0">
            Designed for those who appreciate the finer details of connection.
          </p>
        </div>

        {/* Minimalist List */}
        <div ref={listRef} className="space-y-0">
          {services.map((service) => (
            <div
              key={service.id}
              className="group relative border-b border-black/5 dark:border-white/5 py-12 transition-all duration-500 hover:bg-black/[0.02] dark:hover:bg-white/[0.02] cursor-pointer"
            >
              <div className="flex flex-col md:flex-row items-baseline md:items-center justify-between gap-6 relative z-10">
                <div className="flex items-center gap-8 md:w-1/3">
                  <span className="text-sm font-mono text-[#ff8ba7] opacity-60 font-light">
                    /{service.id}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-['Petrona'] text-[#33272a] dark:text-white group-hover:text-[#ff8ba7] transition-colors duration-300">
                    {service.title}
                  </h3>
                </div>

                <p className="text-[#33272a]/60 dark:text-white/60 font-light md:w-1/3 group-hover:text-[#33272a] dark:group-hover:text-white/90 transition-colors duration-300">
                  {service.description}
                </p>

                <div className="md:w-1/4 flex justify-end">
                  <div className="w-12 h-12 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center text-[#33272a] dark:text-white group-hover:bg-[#ff8ba7] group-hover:border-[#ff8ba7] group-hover:text-white transition-all duration-300">
                    <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
