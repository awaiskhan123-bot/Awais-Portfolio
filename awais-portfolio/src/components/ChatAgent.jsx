import React, { useEffect, useRef, useState } from 'react';
import { Bot, X, Send, RefreshCw, AlertCircle, Sparkles } from 'lucide-react';
import { sendChatMessage, checkBackendHealth, getApiBaseUrl } from '../services/api';

const STORAGE_KEY = 'awais_portfolio_chat_messages_v1';

const initialMessages = [
  {
    id: 'welcome',
    sender: 'bot',
    text: "Hello! I am Awais's AI Assistant. Ask me anything about his machine learning projects, computer vision work, or engineering background."
  }
];

const samplePrompts = [
  'What is AutoGuard AI?',
  "What are Awais's core skills?",
  'Tell me about his computer vision work.',
  'How is this AI backend architected?'
];

export default function ChatAgent() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialMessages;
    } catch {
      return initialMessages;
    }
  });
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [backendStatus, setBackendStatus] = useState('checking'); // 'online' | 'offline' | 'checking'
  const [lastFailedMessage, setLastFailedMessage] = useState(null);
  const messagesEndRef = useRef(null);

  // Save conversation state
  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      /* ignore storage quota issues */
    }
  }, [messages]);

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  // Check backend health
  useEffect(() => {
    let mounted = true;
    checkBackendHealth()
      .then((isOnline) => {
        if (mounted) setBackendStatus(isOnline ? 'online' : 'offline');
      })
      .catch(() => {
        if (mounted) setBackendStatus('offline');
      });

    return () => {
      mounted = false;
    };
  }, []);

  const executeSend = async (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isSending) return;

    const userMsgId = `user-${Date.now()}`;
    setMessages((prev) => [...prev, { id: userMsgId, sender: 'user', text: trimmed }]);
    setInput('');
    setIsSending(true);
    setLastFailedMessage(null);

    try {
      const reply = await sendChatMessage(trimmed);
      setMessages((prev) => [
        ...prev,
        { id: `bot-${Date.now()}`, sender: 'bot', text: reply }
      ]);
      setBackendStatus('online');
    } catch (error) {
      setLastFailedMessage(trimmed);
      setBackendStatus('offline');
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-err-${Date.now()}`,
          sender: 'bot',
          isError: true,
          text: `Backend connection issue: ${error.message || 'Service unreachable'}. You can click retry or reach Awais directly at awaisafridi810@gmail.com.`
        }
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
    executeSend(input);
  };

  const handleRetry = () => {
    if (lastFailedMessage) {
      executeSend(lastFailedMessage);
    }
  };

  const handlePromptClick = (prompt) => {
    executeSend(prompt);
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        type="button"
        className={`agent-fab ${isOpen ? 'hidden' : ''}`}
        onClick={() => setIsOpen(true)}
        aria-label="Open AI Assistant"
      >
        <Bot size={24} />
        <span className="agent-fab-ping" aria-hidden="true"></span>
      </button>

      {/* Slide-out Chat Panel */}
      <aside
        className={`chat-panel glass-panel ${isOpen ? 'open' : ''}`}
        role="dialog"
        aria-label="Awais AI Engineering Assistant"
        aria-hidden={!isOpen}
      >
        <header className="chat-header">
          <div className="chat-title-wrap">
            <div className="chat-avatar">
              <Bot size={20} />
            </div>
            <div>
              <h3>Awais AI Assistant</h3>
              <div className={`chat-status ${backendStatus}`}>
                <span className="status-dot"></span>
                <span>
                  {backendStatus === 'online'
                    ? 'FastAPI Online'
                    : backendStatus === 'offline'
                    ? 'Backend Offline'
                    : 'Connecting...'}
                </span>
              </div>
            </div>
          </div>
          <button
            type="button"
            className="chat-close icon-btn"
            onClick={() => setIsOpen(false)}
            aria-label="Close assistant"
          >
            <X size={18} />
          </button>
        </header>

        <div className="chat-body" role="log" aria-live="polite">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`chat-bubble ${message.sender} ${message.isError ? 'error-bubble' : ''}`}
            >
              {message.isError && <AlertCircle size={15} className="bubble-error-icon" />}
              <p>{message.text}</p>
            </div>
          ))}

          {isSending && (
            <div className="chat-bubble bot typing-bubble" aria-label="AI is thinking...">
              <span></span>
              <span></span>
              <span></span>
            </div>
          )}

          {lastFailedMessage && !isSending && (
            <div className="chat-retry-wrap">
              <button type="button" className="secondary-button btn-xs" onClick={handleRetry}>
                <RefreshCw size={13} /> Retry previous message
              </button>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggestion Prompts */}
        {messages.length <= 2 && (
          <div className="chat-suggestions">
            <span className="suggestions-title"><Sparkles size={12} /> Suggested questions:</span>
            <div className="suggestions-chips">
              {samplePrompts.map((p) => (
                <button
                  key={p}
                  type="button"
                  className="suggestion-chip"
                  onClick={() => handlePromptClick(p)}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}

        <form className="chat-form" onSubmit={handleFormSubmit}>
          <input
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask about Awais's skills, models, projects..."
            disabled={isSending}
            aria-label="Chat input query"
          />
          <button
            type="submit"
            className="chat-send-btn icon-btn"
            disabled={isSending || !input.trim()}
            aria-label="Send message"
          >
            <Send size={16} />
          </button>
        </form>

        <div className="chat-footer-note">
          <span>Connected to {getApiBaseUrl()}</span>
        </div>
      </aside>
    </>
  );
}
