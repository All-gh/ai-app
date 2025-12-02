import React, { useState, useRef, useEffect } from 'react';
import { Send, RefreshCw, Trash2, Copy, Check, Terminal } from 'lucide-react';
import { Button } from './Button';
import { generateAIResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

interface PlaygroundProps {
  initialPrompt?: string;
}

export const Playground: React.FC<PlaygroundProps> = ({ initialPrompt = '' }) => {
  const [input, setInput] = useState(initialPrompt);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Update input when initialPrompt changes
  useEffect(() => {
    if (initialPrompt) {
      setInput(initialPrompt);
      const textarea = document.getElementById('prompt-input');
      if (textarea) textarea.focus();
    }
  }, [initialPrompt]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const responseText = await generateAIResponse(userMessage.content);
      const botMessage: ChatMessage = { role: 'model', content: responseText };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = { 
        role: 'system', 
        content: '抱歉，请求失败。请检查 API Key 设置或网络连接。',
        isError: true 
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleClear = () => {
    setMessages([]);
    setInput('');
  };

  return (
    <div className="flex flex-col h-[600px] w-full bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-[#2A2A35] text-white">
        <h3 className="font-bold flex items-center gap-3">
          <Terminal size={18} className="text-[#8CC63F]" />
          Gemini Playground
        </h3>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={handleClear} 
          disabled={messages.length === 0}
          className="text-slate-300 hover:bg-white/10 hover:text-white"
        >
          <Trash2 size={16} className="mr-2" />
          清空
        </Button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 p-8 text-center">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
              <Send size={32} className="text-slate-300 ml-1" />
            </div>
            <p className="font-medium text-lg text-slate-500">在下方输入框尝试你的提示词</p>
            <p className="text-sm mt-2 text-slate-400">看看 Gemini 会如何回答你</p>
          </div>
        )}
        
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`relative max-w-[85%] rounded-2xl px-5 py-4 text-sm leading-relaxed whitespace-pre-wrap shadow-sm ${
                msg.role === 'user'
                  ? 'bg-[#8CC63F] text-[#2A2A35] font-medium rounded-br-sm'
                  : msg.isError 
                    ? 'bg-red-50 text-red-600 border border-red-200'
                    : 'bg-white text-slate-700 border border-slate-100 rounded-bl-sm'
              }`}
            >
              {msg.role === 'model' && (
                <div className="absolute top-3 right-3">
                  <button 
                    onClick={() => handleCopy(msg.content, index)}
                    className="p-1.5 rounded-md text-slate-300 hover:bg-slate-50 hover:text-[#2A2A35] transition-colors"
                  >
                    {copiedIndex === index ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                </div>
              )}
              {msg.content}
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-100 px-5 py-4 rounded-2xl rounded-bl-sm shadow-sm flex items-center space-x-2">
              <div className="w-2 h-2 bg-[#8CC63F] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 bg-[#8CC63F] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 bg-[#8CC63F] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-slate-200">
        <div className="flex gap-3 relative">
          <textarea
            id="prompt-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="输入你的提示词... (Shift + Enter 换行)"
            className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#8CC63F] focus:outline-none focus:ring-2 focus:ring-[#8CC63F]/20 min-h-[60px] max-h-[150px] bg-slate-50"
            rows={1}
            style={{ minHeight: '60px' }}
          />
          <Button 
            onClick={handleSend} 
            disabled={!input.trim() || isLoading}
            className="absolute right-3 bottom-3 h-9 w-9 p-0 rounded-lg !bg-[#2A2A35] hover:!bg-black text-[#8CC63F]"
          >
            <Send size={18} className="ml-0.5" />
          </Button>
        </div>
        <div className="flex justify-between items-center mt-3 px-1">
          <p className="text-[10px] text-slate-400">
            Powered by Gemini 2.5 Flash
          </p>
          <p className="text-[10px] text-slate-300">
            按 Enter 发送
          </p>
        </div>
      </div>
    </div>
  );
};