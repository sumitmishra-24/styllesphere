import React, { useState, useRef, useEffect } from 'react';
import { Send, X, Bot, User, Loader2, Sparkles, MoveRight } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { cn } from '../lib/utils';
import { GoogleGenAI } from '@google/genai';
import { mockProducts } from '../data';
import { Link } from 'react-router-dom';

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  isThinking?: boolean;
  recommendations?: typeof mockProducts;
}

export function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      type: 'bot',
      content: 'Hi there! I am your StyleSphere AI assistant. I can help you find products, suggest outfits, or answer questions. What are you looking for today?'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg = input.trim();
    setInput('');
    
    // Add user message
    setMessages(prev => [...prev, { id: Date.now().toString(), type: 'user', content: userMsg }]);
    setIsTyping(true);

    try {
      // Simulate API call to Gemini
      // Initialize gemini AI
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const prodStr = mockProducts.map(p => `${p.name} (${p.brand}) - ₹${p.price} - ${p.category} - Colors: ${p.colors.join(',')}`).join('\n');
      
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `You are a helpful e-commerce AI assistant for a fashion store called StyleSphere.
        A user says: "${userMsg}"
        
        Here is our current inventory:
        ${prodStr}
        
        Respond naturally and concisely (max 3 sentences). If the user asks for a product match (e.g. "black sneakers under 2000"), mention the matching products. Format your output as a simple JSON string:
        {
          "reply": "your text response",
          "matchedProductNames": ["Exact Name 1", "Exact Name 2"] // only include if you found good matches
        }`,
        config: {
          responseMimeType: "application/json"
        }
      });
      
      const textResponse = response.text;
      const data = JSON.parse(textResponse);
      
      const matchedProds = data.matchedProductNames 
        ? mockProducts.filter(p => data.matchedProductNames.includes(p.name))
        : [];
        
      setMessages(prev => [...prev, { 
        id: Date.now().toString(), 
        type: 'bot', 
        content: data.reply || "I'm having trouble understanding. Could you rephrase?",
        recommendations: matchedProds.length > 0 ? matchedProds : undefined
      }]);
      
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { 
        id: Date.now().toString(), 
        type: 'bot', 
        content: "Sorry, I'm having trouble connecting right now. Please try again later." 
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={cn(
          "fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gray-900 text-white shadow-xl transition-all duration-300 hover:scale-105 hover:bg-gray-800",
          isOpen && "pointer-events-none translate-y-10 opacity-0"
        )}
      >
        <Sparkles className="h-6 w-6" />
      </button>

      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 flex h-[600px] max-h-[calc(100vh-48px)] w-[380px] max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-gray-200 duration-300 animate-in slide-in-from-bottom-5">
          <div className="flex items-center justify-between border-b bg-gray-900 px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-gray-300" />
              <span className="font-semibold">StyleSphere AI</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="rounded-full p-1 hover:bg-gray-800 transition">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
            {messages.map((msg) => (
              <div key={msg.id} className={cn("flex w-full", msg.type === 'user' ? "justify-end" : "justify-start")}>
                <div className={cn(
                  "relative max-w-[85%] rounded-2xl px-4 py-2.5 text-sm",
                  msg.type === 'user' 
                    ? "bg-gray-900 text-white rounded-br-sm" 
                    : "bg-white text-gray-800 shadow-sm ring-1 ring-gray-100 rounded-bl-sm"
                )}>
                  <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                  
                  {msg.recommendations && msg.recommendations.length > 0 && (
                    <div className="mt-3 space-y-2 border-t border-gray-100 pt-3">
                      <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Recommended for you</p>
                      {msg.recommendations.map(prod => (
                        <Link 
                          key={prod.id} 
                          to={`/product/${prod.id}`}
                          onClick={() => setIsOpen(false)}
                          className="flex items-center gap-3 rounded-lg border border-gray-100 bg-gray-50 p-2 transition hover:bg-gray-100 hover:border-gray-200"
                        >
                          <img src={prod.image} alt={prod.name} className="h-10 w-10 rounded-md object-cover" />
                          <div className="flex-1 min-w-0">
                            <p className="truncate text-xs font-medium text-gray-900">{prod.name}</p>
                            <p className="text-xs text-gray-500">₹{prod.price}</p>
                          </div>
                          <MoveRight className="h-4 w-4 text-gray-400" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex w-full justify-start">
                <div className="flex items-center gap-2 rounded-2xl rounded-bl-sm bg-white px-4 py-3 text-sm shadow-sm ring-1 ring-gray-100">
                  <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
                  <span className="text-gray-500 text-xs font-medium">StyleSphere is thinking...</span>
                </div>
              </div>
            )}
          </div>

          <div className="border-t bg-white p-3">
            <form onSubmit={handleSubmit} className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about sizes, matches, or products..."
                className="flex-1 rounded-full border-gray-200 bg-gray-50 px-4 focus-visible:ring-1"
                disabled={isTyping}
              />
              <Button type="submit" size="icon" className="shrink-0 rounded-full bg-gray-900 text-white hover:bg-gray-800" disabled={!input.trim() || isTyping}>
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
