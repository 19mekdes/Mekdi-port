import React, { useState, useRef, useEffect } from 'react';
import { chatWithAI } from '../../services/api';
import LoadingSpinner from '../../components/Common/LoadingSpinner';

const AIChatModal = ({ project, onClose }) => {
  const [message, setMessage] = useState('');
  const [conversation, setConversation] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [conversation]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const userMessage = { 
      role: 'user', 
      content: message, 
      timestamp: new Date() 
    };
    
    setConversation(prev => [...prev, userMessage]);
    setMessage('');
    setIsLoading(true);
    setError('');

    try {
      console.log('📤 Sending AI request for project:', project.title);
      const response = await chatWithAI({
        projectContext: project.ai_context,
        userQuestion: message
      });

      console.log('AI Response received:', response.data);

      const aiMessage = { 
        role: 'assistant', 
        content: response.data.response,
        timestamp: new Date(),
        usage: response.data.usage
      };
      
      setConversation(prev => [...prev, aiMessage]);
      
    } catch (error) {
      console.error(' AI Chat Error:', error);
      
      const errorText = error.response?.data?.response || 
                       error.response?.data?.error || 
                       'Failed to get AI response. Please try again.';
      
      setError(errorText);
      
      
      const errorMessage = { 
        role: 'assistant', 
        content: `I encountered an error: ${errorText}`,
        timestamp: new Date(),
        isError: true
      };
      
      setConversation(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestedQuestions = [
    "What's the technical architecture?",
    "What technologies did you use?",
    "What challenges did you face?",
    "How does the authentication work?",
    "What databases and APIs did you use?",
    "What are the key features?"
  ];

  const handleSuggestionClick = (question) => {
    setMessage(question);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>AI Assistant: {project.title}</h3>
            <p style={{ fontSize: '0.9rem', color: '#666', margin: 0 }}>
              Ask me anything about this project's technical details
            </p>
          </div>
          <button onClick={onClose} className="close-btn">&times;</button>
        </div>
        
        <div className="chat-container">
          <div className="chat-messages">
            {conversation.length === 0 ? (
              <div className="welcome-section">
                <div className="welcome-message">
                  <h4>💡 Project Analysis Assistant</h4>
                  <p>I can help you understand the technical details of <strong>{project.title}</strong>.</p>
                </div>
                
                <div className="suggested-questions">
                  <p>Try asking:</p>
                  <div className="suggestion-chips">
                    {suggestedQuestions.map((question, index) => (
                      <button
                        key={index}
                        className="suggestion-chip"
                        onClick={() => handleSuggestionClick(question)}
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <>
                {conversation.map((msg, index) => (
                  <div key={index} className={`message ${msg.role} ${msg.isError ? 'error' : ''}`}>
                    <div className="message-content">
                      {msg.content}
                    </div>
                    <div className="message-meta">
                      <small>
                        {msg.role === 'user' ? 'You' : 'AI'} • {msg.timestamp.toLocaleTimeString()}
                        {msg.usage && ` • ${msg.usage.total_tokens} tokens`}
                      </small>
                    </div>
                  </div>
                ))}
              </>
            )}
            
            {isLoading && (
              <div className="message assistant">
                <div className="thinking-indicator">
                  <LoadingSpinner size="small" />
                  <span>Analyzing project details...</span>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
          
          <form onSubmit={handleSendMessage} className="chat-input-form">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask about technologies, architecture, challenges..."
              disabled={isLoading}
            />
            <button 
              type="submit" 
              disabled={isLoading || !message.trim()}
              className="send-button"
            >
              {isLoading ? '🔄' : '📤'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AIChatModal;