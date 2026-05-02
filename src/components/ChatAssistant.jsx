import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Sparkles } from 'lucide-react';
import { getElectionAssistantResponse } from '../api/gemini';
import { motion, AnimatePresence } from 'framer-motion';

const ChatAssistant = () => {
  const [messages, setMessages] = useState([
    { role: 'model', text: "Welcome to ElecAssist. I'm your AI guide to the democratic process. Ask me anything about voting, registration, eligibility, or election timelines — I'm here to help you make your voice count." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    const history = messages.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    }));

    const response = await getElectionAssistantResponse(currentInput, history);
    
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  return (
    <section id="assistant" className="chat-section">
      <div className="container">
        <div className="section-header">
          <h2>AI ELECTION ASSISTANT</h2>
          <p>Powered by Google Gemini — ask real questions, get real answers.</p>
        </div>
        <div className="glass-card chat-container">
          <div className="chat-header">
            <Sparkles className="sparkle-icon" size={18} />
            <h3>LIVE ASSISTANT</h3>
            <div className="chat-status">
              <span className="status-dot"></span>
              <span className="status-text">Online</span>
            </div>
          </div>
          
          <div className="messages-area">
            <AnimatePresence initial={false}>
              {messages.map((msg, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  className={`message ${msg.role === 'user' ? 'user-message' : 'bot-message'}`}
                >
                  <div className="avatar">
                    {msg.role === 'user' ? <User size={15} /> : <Bot size={15} />}
                  </div>
                  <div className="message-content">{msg.text}</div>
                </motion.div>
              ))}
            </AnimatePresence>
            {isLoading && (
              <div className="message bot-message">
                <div className="avatar"><Bot size={15} /></div>
                <div className="typing-dots">
                  <span></span><span></span><span></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSend} className="chat-input-area">
            <input 
              type="text" 
              value={input} 
              onChange={(e) => setInput(e.target.value)}
              placeholder="How do I register to vote?"
              className="chat-input"
              aria-label="Ask the AI election assistant"
            />
            <button type="submit" className="btn btn-primary send-btn" disabled={isLoading} aria-label="Send message">
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ChatAssistant;
