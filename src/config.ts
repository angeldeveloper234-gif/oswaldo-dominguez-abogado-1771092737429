export const config = {
    // Unique Client ID for this Landing Page (Used for Analytics separation)
    // This ID links all visits to the specific client dashboard
    landingClientId: "2683c5b5-c120-46c5-a21c-023a6803472e",

    // Webhook for the 'SpeedContactForm' (Leads)
    contactFormWebhook: "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook-test/contact-form",

    // Supabase Configuration
    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL,
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    },

    // External Links
    bookingUrl: "https://calendly.com/", 
    paymentLink: "https://buy.stripe.com/", 
    googleMapsReviewUrl: "https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID",

    // Chatbot Configuration (Global Template)
    chatbot: {
        webhookUrl: import.meta.env.VITE_N8N_CHAT_WEBHOOK || "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook/187f7214-634a-4ba4-ae42-f1518eb50fa2/chat",
        
        ui: {
            // Identity
            title: "Asistente Legal IA",
            subtitle: "En línea - version DEMO",
            footerText: "Potenciado por Agencia IA",
            
            // Branding / Colors (Tailwind classes)
            primaryColor: "bg-blue-600 hover:bg-blue-700", 
            gradient: "from-blue-600 to-cyan-500",
            accentColor: "bg-green-500"
        },
        
        messages: {
            welcome: "¡Hola! 👋 Soy tu Asistente Legal Virtual. ¿En qué puedo ayudarte hoy?",
            reset: "Conversación reiniciada. ¿En qué más puedo ayudarte?",
            error: "Lo siento, hubo un error de conexión. Por favor intenta de nuevo.",
            fallback: "Lo siento, tuve un problema procesando tu respuesta.",
            negativeIntentKeywords: ['no me sirve', 'inútil', 'basura', 'humano', 'persona']
        }
    },

    // Demo User Data
    demoUser: {
        name: "Visitante Demo",
        email: "visitante@demo.com",
        whatsapp: "+5491100000000"
    },

    // Analytics Configuration
    analytics: {
        webhookUrl: "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook-test/analytics",
        enabled: true
    }
};