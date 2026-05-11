import { motion } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

export function AtmosphereGallery() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const images = [
    {
      src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop",
      alt: "Relaxed espresso setup"
    },
    {
      src: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=1200&auto=format&fit=crop",
      alt: "Barista pouring latte art"
    },
    {
      src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop",
      alt: "Warm inviting corner at Glinka Cafe"
    },
    {
      src: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1200&auto=format&fit=crop",
      alt: "Signature Dark Hot Chocolate"
    }
  ];

  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollPosition = scrollRef.current.scrollLeft;
      const itemWidth = scrollRef.current.clientWidth * 0.85; // Roughly the width of the snapping items
      const newIndex = Math.round(scrollPosition / itemWidth);
      if (newIndex >= 0 && newIndex < images.length) {
        setActiveIndex(newIndex);
      }
    }
  };

  const scrollTo = (index: number) => {
    if (scrollRef.current) {
      const itemWidth = scrollRef.current.clientWidth * 0.85;
      scrollRef.current.scrollTo({
        left: index * itemWidth,
        behavior: 'smooth'
      });
      setActiveIndex(index);
    }
  };

  return (
    <section className="py-24 md:py-32 bg-background overflow-hidden border-t border-b border-primary/5">
      <div className="max-w-7xl mx-auto">
        
        {/* Header content with generous padding */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="px-6 mb-12"
        >
          <h2 className="font-heading text-4xl md:text-5xl text-brand-dark mb-4">Momente la Glinka Cafe</h2>
          <p className="font-body text-primary/70 max-w-sm">Câteva crâmpeie din sanctuarul nostru urban. Trage aer în piept și bucură-te de detaliile fine.</p>
        </motion.div>

        {/* Native Mobile Carousel Implementation */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mobile-carousel md:px-6 md:grid md:grid-cols-4 md:gap-6"
          ref={scrollRef}
          onScroll={handleScroll}
        >
          {images.map((img, idx) => (
            <div 
              key={idx} 
              className="w-[85%] md:w-full flex-shrink-0"
            >
              <div className="img-noise-suppress aspect-square rounded-sm bg-surface-alt border border-brand-dark/5 shadow-sm overflow-hidden">
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  className="w-full h-full object-cover select-none"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </motion.div>

        {/* Decorative drag indicator for mobile */}
        <div className="mt-10 flex justify-center md:hidden">
          <div className="flex gap-3">
            {images.map((_, i) => (
              <button 
                key={i} 
                aria-label={`Slide ${i + 1}`}
                onClick={() => scrollTo(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${i === activeIndex ? 'w-10 bg-brand-dark shadow-sm' : 'w-2.5 bg-brand-dark/20 hover:bg-brand-dark/40'}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
