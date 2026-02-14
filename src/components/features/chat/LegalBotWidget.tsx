import React, { useState, useEffect } from 'react';
import { useChat } from '../../../hooks/useChat';
import { ChatWindow } from './ChatWindow';
import { ChatInput } from './ChatInput';
import { Bot, X, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { config } from '../../../config';

interface LegalBotWidgetProps {
    webhookUrl?: string;
    clientId: string;
}

const STICKY_PROMPTS = [
    "¿Necesitas ayuda legal?",
    "Consulta gratuita aquí",
    "Experiencia comprobada",
    "Litigio Especializado"
];

export const LegalBotWidget: React.FC<LegalBotWidgetProps> = ({ webhookUrl, clientId }) => {
    const finalWebhookUrl = webhookUrl || config.chatbot.webhookUrl;
    const { messages, isLoading, sendMessage, isOpen, setIsOpen, clearHistory } = useChat({ webhookUrl: finalWebhookUrl, clientId });
    
    const [currentPrompt, setCurrentPrompt] = useState(0);

    // Rotate prompts
    useEffect(() => {
        if (isOpen) return;
        const interval = setInterval(() => {
            setCurrentPrompt((prev) => (prev + 1) % STICKY_PROMPTS.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [isOpen]);

    return (
        <>
            {/* Toggle Button & Sticky Prompts */}
            <div className="fixed bottom-6 right-6 z-50 flex items-center gap-4">
                
                {/* Sticky Prompts */}
                <AnimatePresence mode="wait">
                    {!isOpen && (
                        <motion.div
                            key={currentPrompt}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 10 }}
                            className="hidden md:block bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg"
                        >
                            {STICKY_PROMPTS[currentPrompt]}
                        </motion.div>
                    )}
                </AnimatePresence>

                <AnimatePresence>
                    {!isOpen && (
                        <motion.button
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }}
                            onClick={() => setIsOpen(true)}
                            className="relative w-16 h-16 rounded-full bg-gradient-to-br from-[#1B263B] to-[#0D1B2A] border border-[#C6A87C]/30 flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300 group"
                        >
                            {/* Pulse Effect */}
                            <div className="absolute inset-0 rounded-full bg-[#C6A87C] opacity-20 animate-ping" />
                            
                            {/* Robot Icon */}
                            <Bot size={32} className="text-[#C6A87C] drop-shadow-md" />

                            {/* Notification Badge */}
                            <div className="absolute top-0 right-0 w-4 h-4 bg-red-500 rounded-full border-2 border-[#030303] animate-bounce" />
                        </motion.button>
                    )}
                </AnimatePresence>
            </div>

            {/* Chat Window Container */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 30 }}
                        className="fixed inset-0 z-[100] md:inset-auto md:bottom-6 md:right-6 w-full h-full md:w-[400px] md:h-[600px] md:max-h-[80vh] flex flex-col bg-[#0D1B2A]/80 backdrop-blur-xl border border-white/10 md:rounded-2xl shadow-2xl overflow-hidden"
                    >
                        {/* Header */}
                        <div className="p-4 border-b border-white/10 bg-[#030303]/40 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#C6A87C] to-[#8a724a] flex items-center justify-center shadow-lg">
                                        <Bot size={20} className="text-black" />
                                    </div>
                                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#030303] rounded-full"></span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-white text-sm font-serif tracking-wide">ASISTENTE LEGAL</h3>
                                    <p className="text-xs text-[#C6A87C]">Oswaldo Domínguez</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-1">
                                <button
                                    onClick={clearHistory}
                                    className="p-2 text-zinc-400 hover:text-red-400 hover:bg-white/5 rounded-lg transition-colors"
                                    title="Borrar historial"
                                >
                                    <Trash2 size={16} />
                                </button>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                        </div>

                        {/* Body */}
                        <ChatWindow messages={messages} isLoading={isLoading} />

                        {/* Input */}
                        <ChatInput onSend={sendMessage} isLoading={isLoading} />

                        {/* Branding */}
                        <div className="px-4 py-2 bg-black/60 text-[10px] text-center text-zinc-600 uppercase tracking-widest">
                            IA Potenciada por Agencia Digital
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};