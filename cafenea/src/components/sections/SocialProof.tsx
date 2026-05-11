import { motion } from 'framer-motion';

export function SocialProof() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } 
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const reviews = [
    {
      author: "Maria S.",
      text: "Cel mai bun loc din oraș pentru momente de liniște. Ciocolata caldă cu portocală este absolut divină, nu am mai băut nimic similar. Vibe-ul te face să vrei să rămâi ore întregi."
    },
    {
      author: "Alex C.",
      text: "Cafea de specialitate la superlativ, iar personalul te face mereu să te simți inclus și binevenit. Un adevărat sanctuar în inima orașului."
    },
    {
      author: "Elena M.",
      text: "Designul interior este superb, minimalist dar călduros. Recomand flat white-ul și muzica perfect aleasă pe fundal."
    }
  ];

  return (
    <section className="py-24 md:py-32 px-6 bg-surface-alt">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
        
        {/* Rating Column */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="lg:w-1/3 text-center lg:text-left"
        >
          <div className="inline-flex items-center justify-center p-4 bg-brand-dark rounded-full mb-6 text-accent">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </div>
          <h2 className="font-heading text-6xl md:text-7xl text-brand-dark mb-4">4.7 <span className="text-3xl text-primary/40">/ 5</span></h2>
          <div className="flex gap-1 justify-center lg:justify-start mb-4 text-[#E2A38A]">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className={`w-6 h-6 ${i === 4 ? 'opacity-40' : ''}`} viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>
          <p className="font-body text-primary/70 mb-2">Bazat pe 222 recenzii via Google</p>
          <p className="font-body text-sm font-medium text-brand-dark">Apreciați pentru ospitalitate și calitate.</p>
        </motion.div>

        {/* Reviews Grid */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="lg:w-2/3 grid md:grid-cols-2 gap-8"
        >
          {reviews.map((review, idx) => (
            <motion.div 
              key={idx} 
              variants={fadeInUp}
              className={`bg-surface p-8 border border-primary/5 shadow-sm relative ${idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}
            >
              {/* Decorative Quote Mark */}
              <div className="absolute top-4 right-6 font-heading text-6xl text-surface-alt rotate-12 select-none pointer-events-none">"</div>
              <p className="font-body text-primary/80 leading-relaxed mb-6 relative z-10">"{review.text}"</p>
              <div className="font-heading text-xl font-semibold text-brand-dark">— {review.author}</div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
