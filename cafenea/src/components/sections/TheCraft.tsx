import { motion } from 'framer-motion';

export function TheCraft() {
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
      transition: { staggerChildren: 0.15 }
    }
  };

  return (
    <section id="poveste" className="py-24 md:py-32 px-6 bg-surface-alt overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="flex-1 max-w-2xl flex flex-col justify-center"
          >
            <motion.p variants={fadeInUp} className="font-body text-accent font-semibold tracking-widest uppercase text-sm mb-6">
              Arta Cafelei
            </motion.p>
            
            <motion.h2 variants={fadeInUp} className="font-heading text-4xl md:text-5xl lg:text-6xl text-brand-dark mb-8 leading-tight">
              O prăjire artizanală, un mediu fără judecăți.
            </motion.h2>
            
            <motion.div variants={fadeInUp} className="space-y-6 font-body text-primary/80 text-lg leading-relaxed">
              <p>
                La <strong className="text-brand-dark font-semibold">Glinka Cafe</strong>, nu servim doar o băutură, ci cultivăm o experiență. Boabele noastre sunt selectate riguros de la ferme etice și prăjite la nivel local pentru a extrage notele cele mai fine și complexe.
              </p>
              <p>
                Spațiul nostru este gândit ca un sanctuar urban. Indiferent cine ești, ești binevenit aici. Atmosfera noastră inclusivă (LGBTQ+ friendly) a fost concepută tocmai pentru a-ți oferi pauza perfectă, liniștea necesară pentru a citi, a conversa sau pur și simplu a savura momentul prezent.
              </p>
              <p>
                Credem că fiecare ceașcă justifică calitatea supremă, promisiunea noastră de a nu face compromisuri la gust sau la modul în care te facem să te simți.
              </p>
            </motion.div>
            
            <motion.div variants={fadeInUp} className="mt-10">
              <div className="w-16 h-px bg-brand-dark/20"></div>
            </motion.div>
          </motion.div>

          {/* Image Content (Editorial Framed Photo) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 w-full relative group"
          >
            {/* Elegant Background Offset (Frame Effect) */}
            <div className="absolute -inset-4 md:-inset-6 bg-transparent border-[1px] border-black/5 rounded-sm transform translate-x-2 translate-y-2 lg:translate-x-4 lg:translate-y-4"></div>
            
            {/* Main Image Wrapper ensuring strict aspect ratio and premium shadow */}
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-surface shadow-xl z-10 border border-black/5">
              <img 
                src="https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=1600&auto=format&fit=crop" 
                alt="Cafea artizanală și atmosferă caldă" 
                className="w-full h-full object-cover transition-transform duration-1000 ease-[0.22,1,0.36,1] group-hover:scale-105"
              />
            </div>
            
            {/* Minimalist ornamental dot in corners of offset frame */}
            <div className="absolute -inset-4 md:-inset-6 border-[1px] border-transparent">
               <div className="absolute top-0 left-0 w-1 h-1 bg-black/10 transform -translate-x-[2px] -translate-y-[2px]" />
               <div className="absolute top-0 right-0 w-1 h-1 bg-black/10 transform translate-x-[2px] -translate-y-[2px]" />
               <div className="absolute bottom-0 left-0 w-1 h-1 bg-black/10 transform -translate-x-[2px] translate-y-[2px]" />
               <div className="absolute bottom-0 right-0 w-1 h-1 bg-black/10 transform translate-x-[2px] translate-y-[2px]" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
