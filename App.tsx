
import React, { useState, useRef, useCallback } from 'react';
import type { Chat } from '@google/genai';
import { v4 as uuidv4 } from 'uuid';
import { Message, Sender } from './types';
import { createChatSession } from './services/geminiService';
import ChatWindow from './components/ChatWindow';
import MessageInput from './components/MessageInput';
import Header from './components/Header';
import WelcomeScreen from './components/WelcomeScreen';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<Chat | null>(null);

  const handleSendMessage = useCallback(async (inputText: string) => {
    if (!inputText.trim() || isLoading) return;

    if (!chatRef.current) {
      chatRef.current = createChatSession();
    }

    const userMessage: Message = {
      id: uuidv4(),
      text: inputText,
      sender: Sender.USER,
    };
    
    setMessages(prevMessages => [...prevMessages, userMessage]);
    setIsLoading(true);

    const botMessageId = uuidv4();
    // Add a placeholder for the bot's response
    setMessages(prevMessages => [
      ...prevMessages,
      { id: botMessageId, text: '', sender: Sender.BOT },
    ]);

    try {
      const stream = await chatRef.current.sendMessageStream({ message: inputText });

      for await (const chunk of stream) {
        const chunkText = chunk.text;
        setMessages(prevMessages =>
          prevMessages.map(msg =>
            msg.id === botMessageId ? { ...msg, text: msg.text + chunkText } : msg
          )
        );
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages(prevMessages =>
        prevMessages.map(msg =>
          msg.id === botMessageId ? { ...msg, text: 'Sorry, something went wrong. Please try again.' } : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);
  
  const startNewChat = () => {
      setMessages([]);
      chatRef.current = null;
  }

  return (
    <div className="flex flex-col h-screen text-white p-4">
      <Header onNewChat={startNewChat} />
      <main className="flex-1 flex flex-col items-center justify-center overflow-hidden">
        <div className="w-full max-w-4xl h-full flex flex-col bg-black/30 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl shadow-black/50 overflow-hidden">
          {messages.length === 0 ? (
            <WelcomeScreen onSendMessage={handleSendMessage} />
          ) : (
            <ChatWindow messages={messages} isLoading={isLoading} />
          )}
          <MessageInput onSendMessage={handleSendMessage} isLoading={isLoading} />
        </div>
      </main>
    </div>
  );
};

export default App;
