import { useEffect, useRef, useState } from 'react';
import '../styles/chat.css';

const SERVICE_QUERY_PHRASES = [
  'what services',
  'services do you offer',
  'what do you offer',
  'service do you offer',
  'offer services',
  'service offerings',
  'services',
];

function getBotReply(message) {
  const normalized = message.toLowerCase();
  const isServiceQuery = SERVICE_QUERY_PHRASES.some((phrase) => normalized.includes(phrase));

  if (isServiceQuery) {
    return 'We offer: Group Ordering System, Homemade Food & Tiffin Support, Smart Health Food Filter, AI Mood Based Food Recommendation, Catering Services, Smart Subscription, and Hyperlocal Delivery.';
  }

  return 'Thanks! We will get back to you shortly.';
}

function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ from: 'bot', text: 'Hi there! Ask me about our services, orders, or delivery.' }]);
  const [input, setInput] = useState('');
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, open]);

  function handleToggle() {
    setOpen((wasOpen) => {
      const nowOpen = !wasOpen;
      if (nowOpen) {
        setMessages([{ from: 'bot', text: 'Hey!! How can I help you?' }]);
      }
      return nowOpen;
    });
  }

  function handleSend() {
    const trimmed = input.trim();
    if (!trimmed) return;

    setMessages((prev) => [...prev, { from: 'user', text: trimmed }]);
    setInput('');

    setTimeout(() => {
      setMessages((prev) => [...prev, { from: 'bot', text: getBotReply(trimmed) }]);
    }, 600);
  }

  return (
    <>
      <button className="chat-toggle" onClick={handleToggle} aria-label="Open chat">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="10" width="80" height="80" rx="20" fill="#ff8c42" />
          <circle cx="35" cy="35" r="12" fill="#fff" />
          <circle cx="35" cy="35" r="7" fill="#000" />
          <circle cx="65" cy="35" r="12" fill="#fff" />
          <circle cx="65" cy="35" r="7" fill="#000" />
          <path d="M 30 55 Q 50 70 70 55" stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      </button>

      <div className={`chat-widget ${open ? 'active' : ''}`}>
        <div className="chat-header">
          <div>
            <h6>FoodMitra Chat</h6>
            <span>We're here to help 24/7</span>
          </div>
          <button className="chat-close" onClick={() => setOpen(false)} aria-label="Close chat">
            ×
          </button>
        </div>

        <div className="chat-body" ref={bodyRef}>
          {messages.map((message, index) => (
            <div className={`chat-message ${message.from}`} key={index}>
              <p>{message.text}</p>
            </div>
          ))}
        </div>

        <div className="chat-footer">
          <input
            type="text"
            placeholder="Type your message..."
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyUp={(event) => event.key === 'Enter' && handleSend()}
          />
          <button onClick={handleSend}>Send</button>
        </div>
      </div>
    </>
  );
}

export default ChatWidget;
