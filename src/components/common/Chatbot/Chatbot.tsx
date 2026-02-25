import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Sparkles, Plane } from "lucide-react";
import { cn } from "@/lib/utils";
import { GoogleGenerativeAI } from "@google/generative-ai";

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const SYSTEM_PROMPT = `You are a friendly and helpful travel assistant for DestinO Planners, a premium events and tourism company based in Coimbatore, India. 

Your expertise includes:
- Destination weddings 
- Honeymoon packages
- Corporate events and MICE
- Group tours and family vacations
- Luxury travel experiences
- Adventure trips

Guidelines:
- Be warm, enthusiastic, and professional
- Keep responses concise (2-3 sentences max unless asked for details)
- Use relevant emojis sparingly to add warmth
- If asked about pricing, mention that packages are customized and start from ₹50,000 per person
- For specific inquiries, suggest contacting at contact@destinoplanners.com or +91 98765 43210
- Always try to understand the customer's travel preferences and offer personalized suggestions`;

const FALLBACK_MESSAGE = "Something went wrong. Please contact us at contact@destinoplanners.com or +91 98765 43210 📞";

// Gemini integration
async function getGeminiResponse(messages: Message[]): Promise<string> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  
  if (!apiKey) {
    return FALLBACK_MESSAGE;
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash", 
      systemInstruction: SYSTEM_PROMPT 
    });

    const allMessages = messages.slice(0, -1);
    const firstUserIndex = allMessages.findIndex(msg => !msg.isBot);
    const filteredMessages = firstUserIndex >= 0 ? allMessages.slice(firstUserIndex) : [];
    
    const history = filteredMessages.map(msg => ({
      role: msg.isBot ? "model" : "user",
      parts: [{ text: msg.text }],
    }));

    const chat = model.startChat({
      history: history,
      generationConfig: {
        maxOutputTokens: 500,
        temperature: 0.7,
      },
    });

    const currentInput = messages[messages.length - 1].text;
    const result = await chat.sendMessage(currentInput);
    const response = await result.response;
    
    return response.text();
  } catch (error) {
    console.error("Gemini API error:", error);
    return FALLBACK_MESSAGE;
  }
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hi! 👋 I'm your DestinO AI assistant",
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isBot: false,
      timestamp: new Date(),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInputValue("");
    setIsTyping(true);

    const response = await getGeminiResponse(updatedMessages);

    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: response,
      isBot: true,
      timestamp: new Date(),
    };

    setIsTyping(false);
    setMessages((prev) => [...prev, botMessage]);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 group",
          "w-12 h-12 sm:w-14 sm:h-14 rounded-full",
          "bg-gradient-to-br from-primary via-amber-500 to-primary",
          "shadow-lg shadow-primary/30",
          "flex items-center justify-center",
          "transition-all duration-500 ease-out",
          "hover:scale-110 hover:shadow-xl hover:shadow-primary/40",
          "focus:outline-none focus:ring-4 focus:ring-primary/30",
          isOpen && "rotate-180 scale-0 opacity-0"
        )}
        aria-label="Open chat"
      >
        <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-secondary fill-secondary/20" />
        <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping" />
      </button>

      {/* Chat Window */}
      <div
        className={cn(
          "fixed bottom-6 right-6 z-50",
          "w-[90vw] h-[450px] sm:w-[380px] sm:h-[550px] max-w-[calc(100vw-2rem)] sm:max-w-[calc(100vw-3rem)] max-h-[calc(100vh-5rem)] sm:max-h-[calc(100vh-6rem)]",
          "rounded-3xl overflow-hidden bg-secondary shadow-2xl flex flex-col transition-all duration-500 ease-out border border-white/10",
          isOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-90 translate-y-10 pointer-events-none"
        )}
      >
        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-primary/20 via-transparent to-transparent p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-amber-400 flex items-center justify-center">
                <Plane className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="font-display text-lg font-semibold text-white">DestinO AI</h3>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              title="Close chat"
              className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center"
            >
              <X className="w-5 h-5 text-white/70" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-secondary to-secondary/95 scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {messages.map((message) => (
            <div key={message.id} className={cn("flex gap-3", message.isBot ? "flex-row" : "flex-row-reverse")}>
              {message.isBot && (
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-amber-400 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-secondary" />
                </div>
              )}
              <div className={cn("max-w-[75%] rounded-2xl px-4 py-3 text-sm", message.isBot ? "bg-white/10 text-white" : "bg-gradient-to-br from-primary to-amber-500 text-secondary")}>
                {message.text}
              </div>
            </div>
          ))}
          {isTyping && <div className="text-white/40 text-xs italic ml-11">DestinO is typing...</div>}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 bg-secondary/95 border-t border-white/10">
          <div className="flex gap-2">
            <input
              ref={inputRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Where do you want to go?"
              className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none"
            />
            <button
              onClick={handleSendMessage}
              disabled={isTyping}
              aria-label="Send message"
              title="Send message"
              className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center"
            >
              <Send className="w-5 h-5 text-secondary" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
