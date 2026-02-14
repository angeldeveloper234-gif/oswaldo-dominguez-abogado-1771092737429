import { motion } from "framer-motion";

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-end pb-24 bg-[#030303] overflow-hidden">
            {/* Background Image */}
            <div 
                className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=2000&auto=format&fit=crop')" }}
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/80 to-transparent" />

            {/* Content */}
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="max-w-4xl">
                    <motion.h1 
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="font-serif text-[clamp(3.5rem,8vw,9rem)] leading-[0.9] text-white"
                    >
                        <span className="block text-white/40 italic text-4xl md:text-5xl mb-4 font-sans tracking-normal">Reinventing</span> 
                        <span className="block text-white">LEGAL</span> 
                        <span className="block text-[#C6A87C] ml-0 md:ml-20">DEFENSE</span>
                    </motion.h1>

                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="mt-8 flex flex-col md:flex-row gap-8 items-start md:items-center"
                    >
                         <div className="h-px w-24 bg-[#C6A87C]" />
                         <p className="text-zinc-400 max-w-md text-lg leading-relaxed">
                            Oswaldo Domínguez ABOGADO. Litigio especializado y asesoría jurídica de alta autoridad en Puebla.
                         </p>
                    </motion.div>
                </div>
            </div>

            {/* Floating Glass Card */}
            <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-8 right-8 hidden md:block"
            >
                <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-none border-l-2 border-l-[#C6A87C]">
                    <p className="text-white font-serif text-xl">Torre Albertina, Puebla</p>
                    <p className="text-[#C6A87C] text-sm uppercase tracking-widest mt-1">Ubicación Premium</p>
                </div>
            </motion.div>
        </section>
    );
}