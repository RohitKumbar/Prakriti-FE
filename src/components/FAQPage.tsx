import React, { useState } from 'react';
import { CheckCircle, SkipForward } from 'lucide-react';

interface FAQPageProps {
  user: any;
  onComplete: () => void;
  onSkip: () => void;
}

const FAQPage: React.FC<FAQPageProps> = ({ user, onComplete, onSkip }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const questions = [
    {
      id: 'bodyType',
      question: 'What is your primary body constitution (Dosha)?',
      options: [
        { value: 'vata', label: 'Vata (Air + Space) - Thin build, dry skin, active mind' },
        { value: 'pitta', label: 'Pitta (Fire + Water) - Medium build, warm body, focused' },
        { value: 'kapha', label: 'Kapha (Earth + Water) - Heavy build, oily skin, calm nature' },
        { value: 'mixed', label: 'Mixed constitution' },
      ],
    },
    {
      id: 'healthConcern',
      question: 'What is your primary health concern?',
      options: [
        { value: 'stress', label: 'Stress and anxiety management' },
        { value: 'digestion', label: 'Digestive issues' },
        { value: 'detox', label: 'Body detoxification' },
        { value: 'joint', label: 'Joint and muscle problems' },
        { value: 'general', label: 'General wellness and prevention' },
      ],
    },
    {
      id: 'experience',
      question: 'Have you experienced Panchakarma treatments before?',
      options: [
        { value: 'never', label: 'Never tried Ayurvedic treatments' },
        { value: 'basic', label: 'Some basic Ayurvedic treatments' },
        { value: 'panchakarma', label: 'Previous Panchakarma experience' },
        { value: 'regular', label: 'Regular Ayurvedic treatments' },
      ],
    },
  ];

  const handleAnswer = (value: string) => {
    setAnswers(prev => ({ ...prev, [questions[currentQuestion].id]: value }));
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      // Update user profile with answers
      const updatedUser = { ...user, ...answers };
      localStorage.setItem('ayurveda_user', JSON.stringify(updatedUser));
      onComplete();
    }
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full">
        <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20">
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Personalized Assessment</h2>
            <p className="text-gray-600">Help us customize your Ayurvedic journey</p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-500 mb-2">
              <span>Question {currentQuestion + 1} of {questions.length}</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Question */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">
              {questions[currentQuestion].question}
            </h3>

            <div className="space-y-4">
              {questions[currentQuestion].options.map((option, index) => (
                <label
                  key={option.value}
                  className={`flex items-start space-x-3 p-4 border-2 rounded-lg cursor-pointer transition-all duration-300 hover:shadow-md ${
                    answers[questions[currentQuestion].id] === option.value
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 hover:border-green-300'
                  }`}
                >
                  <input
                    type="radio"
                    name={questions[currentQuestion].id}
                    value={option.value}
                    checked={answers[questions[currentQuestion].id] === option.value}
                    onChange={(e) => handleAnswer(e.target.value)}
                    className="mt-1 text-green-600 focus:ring-green-500"
                  />
                  <span className="text-gray-700 leading-relaxed">{option.label}</span>
                  {answers[questions[currentQuestion].id] === option.value && (
                    <CheckCircle className="h-5 w-5 text-green-600 ml-auto" />
                  )}
                </label>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-between items-center">
            <button
              onClick={onSkip}
              className="flex items-center space-x-2 text-gray-500 hover:text-gray-700 transition-colors"
            >
              <SkipForward className="h-4 w-4" />
              <span>Skip Assessment</span>
            </button>

            <button
              onClick={nextQuestion}
              disabled={!answers[questions[currentQuestion].id]}
              className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              {currentQuestion < questions.length - 1 ? 'Next Question' : 'Complete Assessment'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;