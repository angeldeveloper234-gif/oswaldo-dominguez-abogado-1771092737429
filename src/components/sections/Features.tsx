import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const areas = [
    { id: "01", title: "Litigio Civil" },
    { id: "02", title: "Defensa Penal" },
    { id: "03", title: "Derecho Corporativo" },
    { id: "04", title: "Amparo y Protección" },
    { id: "05", title: "Asesoría Jurídica" }
];

export function Features() {
    return (
        <section id="areas" className="py-32 bg-[#030303] text-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="mb-24">
                    <span className="text-xs font-sans tracking-[0.4em] text-[#C6A87C] uppercase block mb-4">Especialidades</span>
                    <h2 className="text-5xl md:text-7xl font-serif text-white">Áreas de Práctica</h2>
                </div>

                <div className="flex flex-col">
                    {areas.map((area, index) => (
                        <motion.div 
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative border-t border-white/10 py-12 flex items-baseline justify-between hover:bg-white transition-colors duration-500 cursor-pointer"
                        >
                            <div className="flex items-baseline gap-12 md:gap-32 px-4 w-full">
                                <span className="text-xs font-mono text-zinc-500 group-hover:text-black transition-colors duration-500">{area.id}</span>
                                <h3 className="text-3xl md:text-6xl font-serif text-zinc-300 group-hover:text-black transition-colors duration-500">
                                    {area.title}
                                </h3>
                            </div>
                            <div className="pr-8 opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-10 group-hover:translate-x-0">
                                <ArrowRight className="w-8 h-8 text-black" />
                            </div>
                        </motion.div>
                    ))}
                    <div className="border-t border-white/10" />
                </div>
            </div>
        </section>
    );
}