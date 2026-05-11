import { motion } from 'framer-motion';

export function VisitUs() {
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
    <section id="vizita" className="bg-[#Fdfbf7] py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
        
        {/* Left Column: Contact Details */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="lg:w-1/2 w-full flex flex-col"
        >
          <motion.div variants={fadeInUp} className="mb-6">
            <span className="inline-flex items-center gap-2 bg-[#F3EFE6] text-[#A67B5B] px-4 py-1.5 rounded-full font-body text-[11px] font-bold tracking-widest uppercase">
              <span>📍</span> Locație & Contact
            </span>
          </motion.div>
          
          <motion.h2 variants={fadeInUp} className="font-heading text-5xl md:text-6xl text-brand-dark mb-10 leading-tight">
            Vino să ne <span className="italic text-[#A67B5B] font-light">vizitezi</span>.
          </motion.h2>

          <div className="grid sm:grid-cols-2 gap-10">
            {/* Adresa */}
            <motion.div variants={fadeInUp} className="space-y-4">
              <h3 className="font-heading text-2xl text-brand-dark">Adresa noastră</h3>
              <div className="font-body text-brand-dark/70 space-y-1">
                <p>Strada Glinka Mihail nr. 7</p>
                <p>014192 București, România</p>
              </div>
            </motion.div>

            {/* Program */}
            <motion.div variants={fadeInUp} className="space-y-4">
              <h3 className="font-heading text-2xl text-brand-dark">Program</h3>
              <ul className="font-body text-brand-dark/70 space-y-2">
                <li className="flex justify-between border-b border-brand-dark/10 pb-1">
                  <span>L-V</span>
                  <span className="font-medium">08:00 - 22:00</span>
                </li>
                <li className="flex justify-between border-b border-brand-dark/10 pb-1">
                  <span>Sâm</span>
                  <span className="font-medium">09:00 - 22:00</span>
                </li>
                <li className="flex justify-between pb-1">
                  <span>Dum</span>
                  <span className="font-medium text-[#D96D42]">09:00 - 20:00</span>
                </li>
              </ul>
            </motion.div>
            
            {/* Contact */}
            <motion.div variants={fadeInUp} className="space-y-4 sm:col-span-2 mt-4 pt-8 border-t border-brand-dark/10">
              <h3 className="font-heading text-2xl text-brand-dark">Contactează-ne direct</h3>
              <div className="font-body flex flex-col sm:flex-row gap-6">
                <a href="tel:+40700000000" className="inline-flex items-center gap-2 text-brand-dark/80 hover:text-[#D96D42] transition-colors font-medium">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  +40 700 000 000
                </a>
                <a href="mailto:salut@glinkacafe.ro" className="inline-flex items-center gap-2 text-brand-dark/80 hover:text-[#D96D42] transition-colors font-medium">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  salut@glinkacafe.ro
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Column: Beautiful Map Embed */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:w-1/2 w-full h-[400px] lg:h-[500px] bg-white p-2 md:p-4 rounded-2xl shadow-xl shadow-brand-dark/5 border border-brand-dark/5"
        >
          <div className="w-full h-full rounded-xl overflow-hidden relative bg-gray-100 shadow-inner">
            <iframe 
              src="https://maps.google.com/maps?q=Strada%20Glinka%20Mihail%207,%20Bucuresti&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0"
              title="Locație Glinka Cafe Coffee"
            />
          </div>
        </motion.div>

      </div>
      
      {/* Footer / Copyright */}
      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-brand-dark/10 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
        <p className="font-body text-sm text-brand-dark/50">
          &copy; {new Date().getFullYear()} Glinka Cafe - Coffee Studio. Toate drepturile rezervate.
        </p>
        <div className="flex gap-6 font-body text-sm text-brand-dark/50">
          <a href="#" className="hover:text-brand-dark transition-colors">Termeni și Condiții</a>
          <a href="#" className="hover:text-brand-dark transition-colors">Politică de Confidențialitate</a>
        </div>
      </div>
    </section>
  );
}
