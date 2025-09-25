
import React from 'react';

interface WelcomeScreenProps {
    onSendMessage: (message: string) => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onSendMessage }) => {
    
    const examplePrompts = [
        "Explain quantum computing in simple terms",
        "What are some creative recipes for a vegetarian dinner?",
        "Write a short story about a robot who discovers music",
        "Give me some ideas for a weekend trip near San Francisco",
    ];

    return (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
            <div className="w-20 h-20 mb-6 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/30">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
            </div>
            <h2 className="text-3xl font-bold text-gray-200">How can I help you today?</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12 w-full max-w-2xl">
                {examplePrompts.map((prompt, index) => (
                    <button
                        key={index}
                        onClick={() => onSendMessage(prompt)}
                        className="p-4 bg-white/5 border border-white/10 rounded-lg text-left hover:bg-white/10 transition-colors duration-200"
                    >
                        <p className="font-semibold text-gray-200">{prompt.split('?')[0].split(' ').slice(0, 4).join(' ')}...</p>
                        <p className="text-sm text-gray-400">{prompt}</p>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default WelcomeScreen;
