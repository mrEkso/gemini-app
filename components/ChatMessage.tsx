
import React, { useState, useEffect } from 'react';
import type { Message } from '../types';
import { Sender } from '../types';

interface ChatMessageProps {
  message: Message;
  isLastMessage: boolean;
}

const UserIcon: React.FC = () => (
    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex-shrink-0"></div>
);

const BotIcon: React.FC = () => (
    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex-shrink-0 flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
    </div>
);

const ChatMessage: React.FC<ChatMessageProps> = ({ message, isLastMessage }) => {
  const [isVisible, setIsVisible] = useState(false);
  const isUser = message.sender === Sender.USER;
  
  useEffect(() => {
    // Only animate the last message
    if (isLastMessage) {
      const timer = setTimeout(() => setIsVisible(true), 50);
      return () => clearTimeout(timer);
    } else {
      setIsVisible(true);
    }
  }, [isLastMessage]);

  const containerClasses = isUser ? 'justify-end' : 'justify-start';
  const bubbleClasses = isUser
    ? 'bg-gradient-to-br from-blue-600 to-cyan-500 rounded-br-none'
    : 'bg-gray-800/50 rounded-bl-none';
  const textClasses = isUser ? 'text-white' : 'text-gray-200';
  
  const formattedText = message.text.split('**').map((part, index) => 
    index % 2 === 1 ? <strong key={index}>{part}</strong> : part
  );

  return (
    <div className={`flex items-end gap-3 ${containerClasses} transition-all duration-500 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
      {!isUser && <BotIcon />}
      <div
        className={`max-w-xl p-4 rounded-2xl shadow-md ${bubbleClasses}`}
      >
        <p className={`text-base whitespace-pre-wrap leading-relaxed ${textClasses}`}>
          {formattedText}
        </p>
      </div>
       {isUser && <UserIcon />}
    </div>
  );
};

export default ChatMessage;
