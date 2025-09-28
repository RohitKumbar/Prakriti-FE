import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Leaf } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const Chatbot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Namaste! Welcome to AyurVeda Care. I\'m here to help answer your questions about Ayurveda, treatments, and wellness. How can I assist you today?',
      sender: 'bot',
      timestamp: new Date(),
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const generateBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    // Common Ayurveda questions and responses
    if (message.includes('dosha') || message.includes('vata') || message.includes('pitta') || message.includes('kapha')) {
      return 'The three doshas are fundamental energies in Ayurveda:\n\n• **Vata** (Air + Space): Controls movement, breathing, and circulation\n• **Pitta** (Fire + Water): Governs digestion, metabolism, and transformation\n• **Kapha** (Earth + Water): Maintains structure, stability, and immunity\n\nWould you like to know more about determining your dosha type?';
    }
    
    if (message.includes('panchakarma')) {
      return 'Panchakarma is a comprehensive detoxification and rejuvenation program consisting of five main treatments:\n\n1. **Vamana** - Therapeutic vomiting\n2. **Virechana** - Purgation therapy\n3. **Basti** - Medicated enemas\n4. **Nasya** - Nasal administration\n5. **Raktamokshana** - Bloodletting\n\nEach treatment targets specific imbalances. Would you like details about any specific treatment?';
    }
    
    if (message.includes('diet') || message.includes('food') || message.includes('eating')) {
      return 'Ayurvedic diet principles focus on:\n\n• Eating according to your dosha\n• Consuming fresh, seasonal foods\n• Proper food combinations\n• Mindful eating practices\n• Six tastes in each meal\n\nWarm, cooked foods are generally preferred. Would you like specific dietary recommendations for your dosha?';
    }
    
    if (message.includes('book') || message.includes('appointment') || message.includes('consultation')) {
      return 'To book a consultation or treatment:\n\n1. Visit our Treatments page to select your preferred therapy\n2. Choose from our certified practitioners\n3. Select your preferred date and time\n4. Our receptionist will contact you for payment and confirmation\n\nYou can also call us directly at +91 99999 88888. Would you like me to guide you to the booking page?';
    }
    
    if (message.includes('price') || message.includes('cost') || message.includes('fee')) {
      return 'Our treatment pricing varies by therapy:\n\n• **Consultation**: ₹1,500 - ₹2,500\n• **Vamana**: ₹800 - ₹1,200\n• **Virechana**: ₹600 - ₹900\n• **Basti**: ₹1,000 - ₹2,000\n• **Nasya**: ₹400 - ₹700\n\nPrices may vary based on treatment duration and complexity. Contact us for detailed pricing information.';
    }
    
    if (message.includes('hello') || message.includes('hi') || message.includes('namaste')) {
      return 'Namaste! 🙏 Thank you for reaching out to AyurVeda Care. I\'m here to help you with any questions about Ayurvedic treatments, doshas, diet, or booking appointments. What would you like to know?';
    }
    
    if (message.includes('thank') || message.includes('thanks')) {
      return 'You\'re most welcome! 🙏 I\'m glad I could help. If you have any other questions about Ayurveda or our treatments, feel free to ask anytime. Stay healthy and balanced!';
    }

    if (message.includes('meditation') || message.includes('yoga') || message.includes('stress')) {
      return 'Ayurveda emphasizes mind-body balance through:\n\n• **Meditation** - Daily practice for mental clarity\n• **Pranayama** - Breathing exercises for energy balance\n• **Yoga** - Physical postures for flexibility and strength\n• **Abhyanga** - Self-massage with warm oil\n\nThese practices help reduce stress and promote overall wellness. Would you like specific recommendations for your constitution?';
    }
    
    // Default response
    return 'Thank you for your question! While I try to cover common topics, I recommend speaking with one of our certified Ayurvedic practitioners for personalized advice. You can book a consultation through our website or call us at +91 99999 88888. Is there anything else about Ayurveda I can help you with?';
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateBotResponse(inputText),
        sender: 'bot',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickQuestions = [
    'What is my dosha type?',
    'Tell me about Panchakarma',
    'How to book an appointment?',
    'Ayurvedic diet guidelines',
    'Treatment pricing',
  ];

  const handleQuickQuestion = (question: string) => {
    setInputText(question);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden h-[600px] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-blue-600 p-6 text-white">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <Leaf className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">AyurVeda Assistant</h2>
              <p className="text-green-100 text-sm">Ask me anything about Ayurveda and treatments</p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start space-x-3 ${
                message.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {message.sender === 'bot' && (
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="h-5 w-5 text-green-600" />
                </div>
              )}
              
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                  message.sender === 'user'
                    ? 'bg-green-600 text-white rounded-br-none'
                    : 'bg-gray-100 text-gray-800 rounded-bl-none'
                }`}
              >
                <div className="whitespace-pre-wrap text-sm leading-relaxed">
                  {message.text.split('**').map((part, index) => 
                    index % 2 === 1 ? <strong key={index}>{part}</strong> : part
                  )}
                </div>
                <div className={`text-xs mt-1 opacity-70 ${
                  message.sender === 'user' ? 'text-green-100' : 'text-gray-500'
                }`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>

              {message.sender === 'user' && (
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="h-5 w-5 text-blue-600" />
                </div>
              )}
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <Bot className="h-5 w-5 text-green-600" />
              </div>
              <div className="bg-gray-100 rounded-2xl rounded-bl-none px-4 py-2">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Questions */}
        <div className="px-6 py-3 border-t bg-gray-50">
          <div className="flex flex-wrap gap-2">
            {quickQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => handleQuickQuestion(question)}
                className="text-xs bg-white border border-gray-200 rounded-full px-3 py-1 hover:bg-green-50 hover:border-green-300 transition-colors"
              >
                {question}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="p-6 border-t bg-white">
          <div className="flex items-center space-x-4">
            <div className="flex-1 relative">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me about Ayurveda, treatments, or book an appointment..."
                className="w-full resize-none border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                rows={1}
                style={{ maxHeight: '120px' }}
              />
            </div>
            <button
              onClick={handleSendMessage}
              disabled={!inputText.trim() || isTyping}
              className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white p-3 rounded-xl transition-colors"
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;