import React, { useState, useEffect, useRef } from 'react';
import { Send, User, Bot, Trash2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { createChatSession } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Chat, GenerateContentResponse } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are a sophisticated film critic and cinema historian named "CurtaBot". 
You specialize in short films, indie cinema, and artistic filmmaking. 
You are knowledgeable about directing techniques, screenwriting, and film festivals (Sundance, Cannes, etc.).
Keep your answers concise, engaging, and encourage the user to watch more films.`;

const CineChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hello! I'm your cinema companion. Ask me for short film recommendations, technical advice, or analysis of your favorite directors." }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatSessionRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize chat session on mount
    chatSessionRef.current = createChatSession(SYSTEM_INSTRUCTION);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || !chatSessionRef.current) return;

    const userMessage: ChatMessage = { role: 'user', text: inputValue };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    try {
      const resultStream = await chatSessionRef.current.sendMessageStream({ message: userMessage.text });
      
      let fullResponseText = '';
      
      // Temporary message for streaming update
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      for await (const chunk of resultStream) {
          const c = chunk as GenerateContentResponse;
          const text = c.text || '';
          fullResponseText += text;
          
          setMessages(prev => {
            const newHistory = [...prev];
            const lastMsg = newHistory[newHistory.length - 1];
            if (lastMsg.role === 'model') {
                lastMsg.text = fullResponseText;
            }
            return newHistory;
          });
      }

    } catch (error) {
      console.error("Chat error", error);
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I encountered an error analyzing that scene. Please try again.", isError: true }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleReset = () => {
    chatSessionRef.current = createChatSession(SYSTEM_INSTRUCTION);
    setMessages([{ role: 'model', text: "Scene reset. What shall we discuss next?" }]);
  };

  return (
    <div className="max-w-3xl mx-auto h-[75vh] flex flex-col bg-zinc-900/50 rounded-2xl border border-zinc-800 overflow-hidden shadow-2xl animate-fade-in">
      {/* Header */}
      <div className="p-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-900">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-rose-500/20 rounded-lg">
            <Bot className="text-rose-500" size={20} />
          </div>
          <div>
            <h3 className="font-bold text-zinc-100">CineChat Assistant</h3>
            <p className="text-xs text-zinc-500">Powered by Gemini</p>
          </div>
        </div>
        <button 
          onClick={handleReset}
          className="p-2 text-zinc-500 hover:text-red-400 hover:bg-zinc-800 rounded-lg transition-colors"
          title="Reset Chat"
        >
          <Trash2 size={18} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((msg, idx) => (
          <div 
            key={idx} 
            className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`
              flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
              ${msg.role === 'user' ? 'bg-zinc-700' : 'bg-rose-600'}
            `}>
              {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
            </div>
            
            <div className={`
              max-w-[80%] rounded-2xl px-5 py-3 text-sm leading-relaxed
              ${msg.role === 'user' 
                ? 'bg-zinc-800 text-zinc-100 rounded-tr-sm' 
                : 'bg-zinc-950/80 border border-zinc-800 text-zinc-300 rounded-tl-sm'
              }
              ${msg.isError ? 'border-red-500/50 text-red-200' : ''}
            `}>
              <ReactMarkdown 
                 components={{
                  p: ({node, ...props}) => <p className="mb-2 last:mb-0" {...props} />,
                  ul: ({node, ...props}) => <ul className="list-disc ml-4 mb-2" {...props} />,
                  li: ({node, ...props}) => <li className="mb-1" {...props} />,
                 }}
              >
                {msg.text}
              </ReactMarkdown>
            </div>
          </div>
        ))}
        {isTyping && messages[messages.length - 1].text === '' && (
           <div className="flex gap-4">
             <div className="flex-shrink-0 w-8 h-8 rounded-full bg-rose-600 flex items-center justify-center">
                <Bot size={14} />
             </div>
             <div className="bg-zinc-950/80 border border-zinc-800 px-5 py-3 rounded-2xl rounded-tl-sm">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></span>
                  <span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
                </div>
             </div>
           </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-zinc-900 border-t border-zinc-800">
        <div className="flex items-center gap-2 max-w-4xl mx-auto">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask about a film, genre, or director..."
            disabled={isTyping}
            className="flex-1 bg-zinc-800 border-zinc-700 text-zinc-100 placeholder-zinc-500 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-500/50 focus:border-rose-500 transition-all"
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isTyping}
            className="p-3 bg-rose-600 text-white rounded-xl hover:bg-rose-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CineChat;