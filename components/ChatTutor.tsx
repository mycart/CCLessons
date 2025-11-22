import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Send, Bot, Sparkles } from 'lucide-react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';

interface Message {
  role: 'user' | 'model';
  text: string;
}

interface ChatTutorProps {
  currentLessonTitle?: string;
  language: Language;
}

export const ChatTutor: React.FC<ChatTutorProps> = ({ currentLessonTitle, language }) => {
  const t = TRANSLATIONS[language];
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: t.chatWelcome }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Reset chat when language changes
  useEffect(() => {
    setMessages([{ role: 'model', text: t.chatWelcome }]);
  }, [language]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsLoading(true);

    try {
      const apiKey = process.env.API_KEY;
      if (!apiKey) {
        throw new Error("API Key not found");
      }

      const ai = new GoogleGenAI({ apiKey });
      
      const systemPrompt = `
        You are a friendly, enthusiastic Chinese Chess (Xiangqi) teacher for children. 
        Your goal is to explain rules simply, use emojis, and be encouraging.
        Current Language: ${language === 'zh' ? 'Chinese (Simplified)' : 'English'}.
        Current Context: The user is currently in a session titled "${currentLessonTitle || (language === 'zh' ? '自由对弈' : 'Free Play')}".
        Keep answers concise (under 80 words usually).
        If asked about strategy, give a very simple tip.
        IMPORTANT: Reply ONLY in ${language === 'zh' ? 'Chinese' : 'English'}.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          { role: 'user', parts: [{ text: systemPrompt + "\n\nUser Question: " + userMsg }] }
        ]
      });

      const text = response.text || (language === 'zh' ? "我在思考下一步... 请再问一次！" : "I'm thinking about the next move... try asking again!");
      
      setMessages(prev => [...prev, { role: 'model', text }]);
    } catch (error) {
      console.error("Gemini Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: t.chatError }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-xl border-4 border-wood-300 overflow-hidden">
      <div className="bg-wood-200 p-4 border-b-2 border-wood-300 flex items-center gap-2">
        <Bot className="text-wood-800" />
        <h3 className="font-serif font-bold text-wood-800 text-lg">{t.chatTitle}</h3>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-orange-50/50">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl p-3 text-sm shadow-sm ${
              msg.role === 'user' 
                ? 'bg-wood-300 text-wood-900 rounded-tr-none' 
                : 'bg-white border border-wood-200 text-gray-700 rounded-tl-none'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-wood-200 rounded-2xl rounded-tl-none p-3 shadow-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-yellow-500 animate-spin" />
              <span className="text-xs text-gray-500">{t.chatSending}</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-3 bg-wood-100 border-t border-wood-300">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={t.chatPlaceholder}
            className="flex-1 rounded-full px-4 py-2 border-2 border-wood-300 focus:outline-none focus:border-wood-800 text-sm"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading}
            className="bg-wood-800 text-white p-2 rounded-full hover:bg-wood-800/90 transition-colors disabled:opacity-50"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};