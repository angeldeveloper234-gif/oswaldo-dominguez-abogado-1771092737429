import { motion } from "framer-motion";

const testimonials = [
    {
        name: "Lucero Blas",
        text: "Excelente servicio, confianza y seriedad. Resolvieron mi caso con total transparencia.",
        img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop"
    },
    {
        name: "Andres Larios",
        text: "Recomendable 100%. Un equipo legal que realmente entiende las necesidades del cliente.",
        img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop"
    }
];

export function Testimonials() {
    return (
        <section id="testimonials" className="bg-[#030303] text-white">
            {testimonials.map((t, i) => (
                <div key={i} className="flex flex-col md:flex-row min-h-[60vh] border-t border-white/10">
                    {/* Image Side */}
                    <div className="w-full md:w-1/2 relative min-h-[400px]">
                        <div className="absolute inset-0 bg-zinc-900">
                             <img 
                                src={t.img} 
                                alt={t.name} 
                                className="w-full h-full object-cover grayscale opacity-60"
                             />
                        </div>
                        <div className="absolute inset-0 bg-[#030303]/20" />
                    </div>

                    {/* Text Side */}
                    <div className="w-full md:w-1/2 p-12 md:p-24 flex flex-col justify-center border-l border-white/10">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="text-[#C6A87C] text-6xl font-serif leading-none block mb-8">“</span>
                            <p className="text-2xl md:text-4xl font-serif italic leading-relaxed text-zinc-200 mb-12">
                                {t.text}
                            </p>
                            <div>
                                <h4 className="text-[#C6A87C] uppercase tracking-widest text-sm font-bold">{t.name}</h4>
                                <div className="flex text-yellow-500 mt-2 text-xs gap-1">
                                    <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            ))}
        </section>
    );
}