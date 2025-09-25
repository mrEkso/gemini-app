
import React, { useEffect, useRef } from 'react';
import type { Message } from '../types';
import { Sender } from '../types';
import ChatMessage from './ChatMessage';
import LoadingIndicator from './LoadingIndicator';

interface ChatWindowProps {
  messages: Message[];
  isLoading: boolean;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isLoading }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto">
      {messages.map((msg, index) => (
        <ChatMessage key={msg.id} message={msg} isLastMessage={index === messages.length -1} />
      ))}
      {isLoading && messages[messages.length - 1]?.sender === Sender.USER && (
         <div className="flex justify-start">
             <div className="flex items-center space-x-3 text-base">
                <div className="p-4 bg-gray-800/50 rounded-2xl rounded-bl-none">
                    <LoadingIndicator />
                </div>
             </div>
         </div>
      )}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default ChatWindow;
