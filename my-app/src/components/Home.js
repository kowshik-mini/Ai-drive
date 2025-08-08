import React, { useState, useEffect, useRef } from 'react';
import './Home.css';

const Home = ({ darkMode, toggleDarkMode }) => {
  const [messages, setMessages] = useState([
    {
      text: "Hello! I'm your Agriculture AI Assistant. How can I help you with your farming questions today?",
      sender: 'bot',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = { text: inputValue, sender: 'user' };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Here you would connect to your backend API
      // const response = await fetch('your-backend-api-endpoint', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ message: inputValue })
      // });
      // const data = await response.json();

      // Simulating API response
      setTimeout(() => {
        const botResponse = {
          text: getBotResponse(inputValue),
          sender: 'bot',
        };
        setMessages((prev) => [...prev, botResponse]);
        setIsLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error:', error);
      setMessages((prev) => [
        ...prev,
        { text: "Sorry, I'm having trouble connecting to the server.", sender: 'bot' },
      ]);
      setIsLoading(false);
    }
  };

  // Simple response logic - replace with your actual AI logic
  const getBotResponse = (userInput) => {
    const input = userInput.toLowerCase();
    
    if (input.includes('hello') || input.includes('hi')) {
      return "Hello there! How can I assist you with your agricultural needs today?";
    } else if (input.includes('soil') || input.includes('fertility')) {
      return "Soil health is crucial for farming. Consider testing your soil pH and nutrient levels. Organic matter like compost can improve soil fertility.";
    } else if (input.includes('pest') || input.includes('insect')) {
      return "For pest management, consider integrated pest management (IPM) strategies. This includes crop rotation, biological controls, and targeted pesticide use when necessary.";
    } else if (input.includes('water') || input.includes('irrigation')) {
      return "Efficient irrigation is key. Drip irrigation can save water while ensuring plants get what they need. The amount of water depends on your crop type, soil, and climate.";
    } else if (input.includes('crop') || input.includes('plant')) {
      return "Crop selection depends on your region's climate, soil type, and market demand. Would you like information about specific crops suitable for your area?";
    } else if (input.includes('weather') || input.includes('climate')) {
      return "Weather significantly impacts agriculture. Monitoring local forecasts can help with planting and harvesting decisions. Climate-smart agriculture techniques can help adapt to changing conditions.";
    } else {
      return "That's an interesting question about agriculture. For more specific advice, please provide details about your location, crop type, and specific concerns.";
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      handleSendMessage(e);
    }
  };

  return (
    <div className="home-container">
      <header className="chat-header">
        <h1>🌱 AgriAI Assistant</h1>
        <button onClick={toggleDarkMode} className="theme-toggle">
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      </header>

      <div className="chat-container">
        <div className="messages-container">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`message ${message.sender === 'user' ? 'user-message' : 'bot-message'}`}
            >
              <div className="message-content">
                {message.text.split('\n').map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="message bot-message">
              <div className="message-content loading">
                <div className="loading-dots">
                  <div></div>
                  <div></div>
                  <div></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSendMessage} className="input-container">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything about agriculture..."
            rows="1"
          />
          <button type="submit" disabled={!inputValue.trim() || isLoading}>
            {isLoading ? (
              <div className="spinner"></div>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Home;