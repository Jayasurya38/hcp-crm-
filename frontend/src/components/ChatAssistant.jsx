import React, { useState, useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addChatMessage, setFormData } from '../redux/interactionSlice';
import axios from 'axios';
import { Bot, Send, User } from 'lucide-react';

const ChatAssistant = () => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messages = useSelector((state) => state.interaction.chatMessages);
  const dispatch = useDispatch();
  const endOfMessagesRef = useRef(null);

  const scrollToBottom = () => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: 'user', text: input };
    dispatch(addChatMessage(userMessage));
    setInput('');
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:8000/api/chat', { message: input });
      dispatch(addChatMessage({ sender: 'ai', text: response.data.reply }));
      
      // If the AI extracted form data (from log_interaction or edit_interaction), auto-fill the form
      if (response.data.form_data) {
        dispatch(setFormData(response.data.form_data));
      }
    } catch (error) {
      console.error('Chat error:', error);
      dispatch(addChatMessage({ sender: 'ai', text: 'Sorry, I encountered an error. Ensure the backend is running and the Groq API key is valid.' }));
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col bg-white rounded-lg shadow h-[85vh] w-[400px] border border-gray-200">
      <div className="p-4 border-b flex flex-col gap-1 bg-white rounded-t-lg">
        <div className="flex items-center gap-2 text-blue-600">
          <Bot size={20} />
          <h2 className="font-semibold text-gray-800 text-sm">AI Assistant</h2>
        </div>
        <p className="text-xs text-gray-500 ml-7">Log interaction via chat</p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 text-sm">
        {messages.map((msg, index) => (
          <div key={index} className={`flex gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.sender === 'user' ? 'bg-blue-600 text-white' : 'bg-green-600 text-white'}`}>
              {msg.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
            </div>
            <div className={`p-3 rounded-lg max-w-[80%] shadow-sm ${msg.sender === 'user' ? 'bg-blue-600 text-white' : 'bg-white text-gray-800 border'}`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-3 flex-row">
            <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center shrink-0">
              <Bot size={16} />
            </div>
            <div className="p-3 rounded-lg bg-white text-gray-500 border italic flex items-center gap-2">
              <span className="animate-pulse">●</span>
              <span className="animate-pulse delay-100">●</span>
              <span className="animate-pulse delay-200">●</span>
            </div>
          </div>
        )}
        <div ref={endOfMessagesRef} />
      </div>

      <div className="p-4 border-t bg-white rounded-b-lg">
        <div className="flex items-center gap-2 bg-gray-100 rounded-full pr-2 pl-4 py-1">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Describe interaction..."
            className="flex-1 bg-transparent focus:outline-none py-2 text-sm text-gray-700"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className={`px-4 py-2 rounded flex items-center gap-2 text-sm font-medium transition-colors ${input.trim() ? 'bg-gray-500 text-white hover:bg-gray-600' : 'bg-gray-400 text-white cursor-not-allowed'}`}
          >
            <Send size={14} className="-rotate-45" /> Log
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatAssistant;
