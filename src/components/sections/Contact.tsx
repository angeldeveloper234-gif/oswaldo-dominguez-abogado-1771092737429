import { motion } from "framer-motion";
import { MapPin, Phone, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
    return (
        <section id="contact" className="py-32 bg-[#030303] relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    
                    {/* Info */}
                    <div className="space-y-12">
                        <div>
                            <span className="text-xs font-sans tracking-[0.4em] text-[#C6A87C] uppercase block mb-4">Contacto</span>
                            <h2 className="text-5xl md:text-7xl font-serif text-white">Hablemos de su Caso</h2>
                        </div>
                        
                        <div className="space-y-8 text-zinc-400 font-light">
                            <div className="flex items-start gap-4">
                                <MapPin className="w-6 h-6 text-[#C6A87C] mt-1" />
                                <p className="text-lg">Torre Albertina, Puebla, México.</p>
                            </div>
                            <div className="flex items-start gap-4">
                                <Phone className="w-6 h-6 text-[#C6A87C] mt-1" />
                                <p className="text-lg">+52 222 186 4256</p>
                            </div>
                            <div className="flex items-start gap-4">
                                <Facebook className="w-6 h-6 text-[#C6A87C] mt-1" />
                                <a href="https://www.facebook.com/oswalegal/?locale=es_LA" target="_blank" className="text-lg hover:text-white transition-colors">/oswalegal</a>
                            </div>
                        </div>

                        <form className="space-y-6 max-w-md">
                            <div className="space-y-2">
                                <input 
                                    type="text" 
                                    placeholder="NOMBRE COMPLETO" 
                                    className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-[#C6A87C] transition-colors placeholder:text-zinc-600 font-serif"
                                />
                            </div>
                            <div className="space-y-2">
                                <input 
                                    type="email" 
                                    placeholder="CORREO ELECTRÓNICO" 
                                    className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-[#C6A87C] transition-colors placeholder:text-zinc-600 font-serif"
                                />
                            </div>
                             <div className="space-y-2">
                                <textarea 
                                    rows={3}
                                    placeholder="DETALLES DEL CASO" 
                                    className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-[#C6A87C] transition-colors placeholder:text-zinc-600 font-serif resize-none"
                                />
                            </div>
                            <Button className="bg-[#C6A87C] text-black hover:bg-white rounded-none px-8 py-6 uppercase tracking-widest text-xs font-bold w-full md:w-auto">
                                Enviar Mensaje
                            </Button>
                        </form>
                    </div>

                    {/* Dark Map */}
                    <div className="h-[600px] w-full bg-zinc-900 grayscale invert contrast-125 brightness-75 overflow-hidden">
                        <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.498877840139!2d-98.22661332402176!3d19.04179505295286!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85cfc0e9a32babbb%3A0xcf361f345020989d!2sOswaldo%20Dom%C3%ADnguez%20ABOGADO!5e0!3m2!1ses-419!2smx!4v1708530000000!5m2!1ses-419!2smx" 
                            width="100%" 
                            height="100%" 
                            style={{ border: 0 }} 
                            allowFullScreen 
                            loading="lazy" 
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}