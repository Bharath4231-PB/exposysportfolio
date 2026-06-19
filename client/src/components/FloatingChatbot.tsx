import { useState, useRef, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";
import { AIChatBox, type Message } from "./AIChatBox";
import { Button } from "./ui/button";
import { trpc } from "@/lib/trpc";
import { motion, AnimatePresence } from "framer-motion";

export function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "system", content: "You are a helpful AI assistant for Exposys Data Labs, an innovative technology company specializing in AI, Data Science, and Web Development. Be polite, professional, and helpful. Keep responses concise." },
    { role: "assistant", content: "Hello! I am the Exposys AI Assistant. How can I help you today?" }
  ]);

  const [isPending, setIsPending] = useState(false);

  const getBotResponse = (userMsg: string): string => {
    const msg = userMsg.toLowerCase();
    if (msg.includes("hello") || msg.includes("hi") || msg.includes("hey")) {
      return "Hello! How can I help you today? I can answer questions about our services, internships, careers, or contact information.";
    }
    if (msg.includes("service") || msg.includes("software") || msg.includes("web") || msg.includes("mobile") || msg.includes("app") || msg.includes("development")) {
      return "Exposys Data Labs offers premium services including:\n\n- **Software Development:** Custom software solutions tailored to your business needs.\n- **Web Development:** High-performance, responsive websites and web applications.\n- **Mobile App Development:** Seamless native and cross-platform mobile apps.";
    }
    if (msg.includes("contact") || msg.includes("phone") || msg.includes("email") || msg.includes("address") || msg.includes("location") || msg.includes("where")) {
      return "You can reach us at:\n\n- **Phone:** +91 7795207065\n- **Email:** hr@exposysdata.com\n- **Address:** 4th floor, YVR Cave, 56, Kakolu Rd, Yelahanka, Rajanukunte, Bengaluru, Karnataka 560064, India";
    }
    if (msg.includes("internship") || msg.includes("training") || msg.includes("domain") || msg.includes("student")) {
      return "We offer high-quality internship programs in multiple domains, including **Web Development**, **Data Science**, **Internet of Things (IoT)**, and **Machine Learning & AI**. You can drop an inquiry through our contact form.";
    }
    if (msg.includes("career") || msg.includes("job") || msg.includes("work") || msg.includes("join")) {
      return "We are always looking for talented individuals to join our team! Please head over to our Careers section or contact us via hr@exposysdata.com to share your resume.";
    }
    return "Thank you for reaching out! I'm here to help you learn more about Exposys Data Labs. Feel free to ask about our **services**, **internships**, **careers**, or **contact details**.";
  };

  const handleSend = (content: string) => {
    const newMessages: Message[] = [...messages, { role: "user", content }];
    setMessages(newMessages);
    setIsPending(true);
    
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        { role: "assistant", content: getBotResponse(content) }
      ]);
      setIsPending(false);
    }, 800);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95, originX: 1, originY: 1 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="mb-4 w-[350px] sm:w-[400px] h-[500px] bg-white rounded-2xl border border-[var(--border)] shadow-[0_8px_40px_rgba(74,144,217,0.15)] overflow-hidden flex flex-col"
          >
            <div className="bg-gradient-to-r from-[var(--workspace-blue)] to-[var(--workspace-purple)] p-4 text-white flex justify-between items-center z-10">
              <div className="font-semibold flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                Exposys AI
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-white hover:text-white/80 hover:bg-white/10 h-8 w-8 rounded-full" 
                onClick={() => setIsOpen(false)}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="flex-1 overflow-hidden bg-gray-50/50">
              <AIChatBox
                messages={messages.filter(m => m.role !== 'system')}
                onSendMessage={handleSend}
                isLoading={isPending}
                height="100%"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="relative group w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-r from-[var(--workspace-blue)] to-[var(--workspace-purple)] shadow-[0_4px_20px_rgba(74,144,217,0.35)] hover:shadow-[0_8px_30px_rgba(74,144,217,0.5)] transition-all duration-300"
          >
            
            <div className="w-full h-full rounded-full flex items-center justify-center transition-transform duration-300">
               <MessageCircle className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
            </div>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
