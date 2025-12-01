import React, { useState, useRef, useEffect } from 'react';
import { ChatbotIcon, SendIcon, CloseIcon } from './IconComponents';
import { ChatMessage } from '../types';

interface ChatbotProps {
  isOpen: boolean;
  onToggle: () => void;
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  isSending: boolean;
}

const Chatbot: React.FC<ChatbotProps> = ({ isOpen, onToggle, messages, onSendMessage, isSending }) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<null | HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSendMessage(input);
      setInput('');
    }
  };

  return (
    <>
      <div className={`fixed bottom-24 right-5 w-[calc(100%-2.5rem)] max-w-sm h-[70%] max-h-[500px] bg-[#fdfdff] rounded-2xl shadow-2xl flex flex-col transition-all duration-300 ease-in-out z-40 ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
        {/* Header */}
        <header className="p-4 bg-gradient-to-r from-violet-400 to-rose-400 text-white rounded-t-2xl flex items-center gap-3">
          <ChatbotIcon className="w-8 h-8"/>
          <h2 className="text-lg font-bold">Career Talk</h2>
        </header>

        {/* Messages */}
        <div className="flex-grow p-4 overflow-y-auto">
          <div className="space-y-4">
            {messages.map((msg, index) => (
              <div key={index} className={`flex items-end gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.role === 'model' && <div className="w-8 h-8 flex-shrink-0 bg-[#A8E6CF] rounded-full flex items-center justify-center"><ChatbotIcon className="w-5 h-5 text-emerald-800"/></div>}
                <div className={`max-w-[80%] p-3 rounded-2xl ${msg.role === 'user' ? 'bg-[#D6A4E6] text-white rounded-br-none' : 'bg-[#A8E6CF] text-gray-800 rounded-bl-none'}`}>
                  <p className="text-sm" style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</p>
                </div>
              </div>
            ))}
            {isSending && (
                <div className="flex items-end gap-2 justify-start">
                    <div className="w-8 h-8 flex-shrink-0 bg-[#A8E6CF] rounded-full flex items-center justify-center"><ChatbotIcon className="w-5 h-5 text-emerald-800"/></div>
                    <div className="max-w-[80%] p-3 rounded-2xl bg-[#A8E6CF] text-gray-800 rounded-bl-none">
                        <div className="flex items-center justify-center gap-1.5 p-2">
                            <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                            <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                            <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
                        </div>
                    </div>
                </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input */}
        <footer className="p-3 border-t border-gray-200 bg-white rounded-b-2xl">
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              className="flex-grow p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-400"
              disabled={isSending}
              aria-label="Chat input"
            />
            <button type="submit" disabled={!input.trim() || isSending} className="p-2 bg-violet-500 text-white rounded-full disabled:bg-gray-300" aria-label="Send message">
              <SendIcon className="w-5 h-5" />
            </button>
          </form>
        </footer>
      </div>

      <button onClick={onToggle} className="fixed bottom-5 right-5 w-16 h-16 bg-gradient-to-br from-violet-500 to-rose-400 text-white rounded-full shadow-lg flex items-center justify-center z-50 transition-all duration-300 hover:scale-110 active:scale-95 transform" aria-label={isOpen ? 'Close chat' : 'Open chat'}>
        {isOpen ? <CloseIcon className="w-8 h-8" /> : <ChatbotIcon className="w-8 h-8" />}
      </button>
    </>
  );
};

export default Chatbot;
