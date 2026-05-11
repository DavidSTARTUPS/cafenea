import { motion } from 'framer-motion';
import { Button } from '../../../ui/button';

export function Hero() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } 
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  return (
    <section className="relative min-h-dvh flex flex-col lg:flex-row bg-[#FDFBF7]">
      
      {/* Left Column: Image (Takes up ~55% on desktop) */}
      <div className="relative w-full lg:w-[55%] h-[50dvh] lg:h-dvh order-2 lg:order-1">
        <motion.div 
          initial={{ opacity: 0, scale: 1.05 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2000&auto=format&fit=crop" 
            alt="Glinka Cafe Specialty Coffee" 
            className="w-full h-full object-cover"
          />
          {/* Subtle gradient overlay to match image aesthetics, not too dark */}
          <div className="absolute inset-0 bg-black/10" />
        </motion.div>
      </div>

      {/* Right Column: Content (Takes up ~45% on desktop) */}
      <div className="relative w-full lg:w-[45%] flex flex-col justify-center order-1 lg:order-2 px-8 py-20 lg:px-16 xl:px-24">
        <motion.div 
          initial="hidden" 
          animate="visible" 
          variants={staggerContainer}
          className="max-w-xl mx-auto lg:mx-0"
        >
          {/* Eyebrow Label */}
          <motion.div variants={fadeInUp} className="mb-8">
            <span className="inline-flex items-center gap-2 bg-[#F3EFE6] text-[#A67B5B] px-4 py-1.5 rounded-full font-body text-[11px] font-bold tracking-widest uppercase">
              <span>☕️</span> Cafea De Specialitate
            </span>
          </motion.div>
          
          {/* Main Heading */}
          <motion.h1 
            variants={fadeInUp} 
            className="font-heading text-5xl sm:text-6xl lg:text-5xl xl:text-7xl leading-[1.1] mb-6 text-brand-dark"
          >
            Pasiune pentru <br/>
            <span className="italic text-[#A67B5B] font-light">momentele perfecte</span>
          </motion.h1>
          
          {/* Description */}
          <motion.p 
            variants={fadeInUp} 
            className="font-body text-brand-dark/70 text-lg leading-relaxed mb-10 max-w-md"
          >
            Glinka Cafe Coffee Studio — boabe de origine proaspăt prăjite, 
            ambient relaxant și o echipă pasionată în inima orașului. 
            Vino să îți găsești refugiul cu gust.
          </motion.p>
          
          {/* Action Buttons */}
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 mb-16">
            <a href="#meniu" className="block">
              <Button className="w-full sm:w-auto bg-[#D96D42] text-white hover:bg-[#C25D34]">
                Descoperă Meniul 
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Button>
            </a>
            
            <a href="#vizita" className="block">
              <Button variant="outline" className="w-full sm:w-auto border-brand-dark/20 text-brand-dark hover:bg-brand-dark/5">
                Vizitează-ne
              </Button>
            </a>
          </motion.div>

          {/* Social Proof Mini */}
          <motion.div variants={fadeInUp} className="flex items-center gap-3">
            <div className="flex text-[#F5B400]">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg key={star} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="font-body text-xs text-brand-dark/60">
              <span className="font-bold text-brand-dark">4.9</span> din 5 • 128 recenzii pe Google
            </p>
          </motion.div>

        </motion.div>
      </div>

    </section>
  );
}
