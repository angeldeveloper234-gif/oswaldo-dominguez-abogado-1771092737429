export function Footer() {
    return (
        <footer className="bg-[#030303] text-white pt-24 pb-8 overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                 <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div className="mb-8 md:mb-0">
                        <p className="text-[#C6A87C] text-xs uppercase tracking-widest mb-4">Asesoría Jurídica y Litigio</p>
                        <div className="flex gap-6 text-sm text-zinc-500">
                            <a href="#" className="hover:text-white transition-colors">Aviso de Privacidad</a>
                            <a href="#" className="hover:text-white transition-colors">Términos Legales</a>
                        </div>
                    </div>
                    <p className="text-zinc-600 text-xs">© {new Date().getFullYear()} Oswaldo Domínguez. Todos los derechos reservados.</p>
                 </div>

                 {/* HUGE TYPOGRAPHY */}
                 <div className="border-t border-white/10 pt-4">
                    <h1 className="text-[12vw] leading-none font-serif text-center text-zinc-900 select-none pointer-events-none tracking-tight">
                        OSWALDO
                    </h1>
                 </div>
            </div>
        </footer>
    );
}