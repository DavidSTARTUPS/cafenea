import { motion } from 'framer-motion';

export function MenuPresentation() {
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
      transition: { staggerChildren: 0.1 }
    }
  };

  const menuData = [
    {
      category: "Espresso Bar",
      items: [
        { name: "Specialty Coffee: Latte", desc: "Singel origin bean, extracție perfectă cu lapte texturat fin.", price: "24 lei" },
        { name: "Flat White", desc: "Echilibrul ideal între intensitatea espresso-ului dublu și dulceața laptelui.", price: "22 lei" },
        { name: "V60 / Pour Over", desc: "Meticulos preparat pentru a evidenția claritatea aromelor florale și fructate.", price: "28 lei" }
      ]
    },
    {
      category: "Signature Drinks",
      items: [
        { 
          name: "Ciocolată Caldă Neagră Cu Portocală", 
          desc: "Semnătura noastră. Cacao neagră intensă, cremoasă, cu o infuzie delicată și răcoroasă de citrice.", 
          price: "32 lei",
          highlight: true
        },
        { name: "Cold Brew Tonic", desc: "Cafea extrasă la rece timp de 18 ore, servită cu apă tonică premium.", price: "26 lei" }
      ]
    },
    {
      category: "Refreshers",
      items: [
        { name: "Suc De Cătină", desc: "Sursă pură de vitamine, presat la rece on-site. Acidulat și energizant.", price: "26 lei" },
        { name: "Frappe Clasic", desc: "Vibrația verii, cu un kick de cofeină și cremă catifelată.", price: "28 lei" }
      ]
    }
  ];

  return (
    <section id="meniu" className="py-24 md:py-32 px-6 bg-surface">
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="text-center mb-20"
        >
          <p className="font-body text-accent font-semibold tracking-widest uppercase text-sm mb-4">
            Selecția Noastră
          </p>
          <h2 className="font-heading text-5xl md:text-6xl text-brand-dark mb-6">Meniu Artizanal</h2>
          <div className="w-12 h-px bg-brand-dark/20 mx-auto"></div>
        </motion.div>

        {/* Menu Layout */}
        <div className="space-y-20">
          {menuData.map((section, sectionIdx) => (
            <motion.div 
              key={sectionIdx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={staggerContainer}
            >
              <motion.h3 variants={fadeInUp} className="font-heading text-3xl text-brand-dark border-b border-surface-alt pb-4 mb-8">
                {section.category}
              </motion.h3>
              
              <div className="space-y-10">
                {section.items.map((item, itemIdx) => (
                  <motion.div key={itemIdx} variants={fadeInUp} className="group relative">
                    {/* Item Row */}
                    <div className="flex justify-between items-baseline gap-4 mb-2">
                      <div className="flex items-center gap-3">
                        <h4 className={`font-body text-xl font-medium tracking-tight ${item.highlight ? 'text-accent' : 'text-primary'}`}>
                          {item.name}
                        </h4>
                        {item.highlight && (
                          <span className="bg-accent/10 border border-accent/20 text-accent text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-sm">
                            Signature
                          </span>
                        )}
                      </div>
                      
                      {/* Price dots (elegant connecting dots) */}
                      <div className="flex-1 border-b border-dotted border-primary/20 relative -top-2 mx-2 opacity-30 md:opacity-100 hidden sm:block"></div>
                      
                      <span className="font-body text-lg font-medium text-brand-dark shrink-0">
                        {item.price}
                      </span>
                    </div>
                    
                    {/* Item Description */}
                    <p className={`font-body text-sm leading-relaxed max-w-[85%] ${item.highlight ? 'text-brand-dark/80 font-medium' : 'text-primary/60'}`}>
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Note */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-20 text-center font-body text-sm text-primary/40 italic"
        >
          *La prepararea laptelui oferim fără cost suplimentar opțiuni vegetale (ovăz, migdale).
        </motion.div>
      </div>
    </section>
  );
}
