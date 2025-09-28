import React, { useState, useEffect } from 'react';
import { Leaf, User, Calendar, BookOpen, Package, MessageCircle, Star, Bell, Menu, X } from 'lucide-react';
import WelcomePage from './components/WelcomePage';
import AuthPage from './components/AuthPage';
import FAQPage from './components/FAQPage';
import Dashboard from './components/Dashboard';
import TreatmentDetails from './components/TreatmentDetails';
import Profile from './components/Profile';
import Inventory from './components/Inventory';
import Education from './components/Education';
import Chatbot from './components/Chatbot';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  bodyType?: string;
  bookings: Booking[];
}

interface Booking {
  id: string;
  treatmentType: string;
  doctorId: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'completed';
  contactInfo?: string;
}

function App() {
  const [currentPage, setCurrentPage] = useState('welcome');
  const [user, setUser] = useState<User | null>(null);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  useEffect(() => {
    // Check for saved user session
    const savedUser = localStorage.getItem('ayurveda_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setCurrentPage('dashboard');
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('ayurveda_user', JSON.stringify(userData));
    setCurrentPage('faq');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('ayurveda_user');
    setCurrentPage('welcome');
  };

  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: Calendar },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'treatments', label: 'Treatments', icon: Leaf },
    { id: 'inventory', label: 'Inventory', icon: Package },
    { id: 'education', label: 'Education', icon: BookOpen },
    { id: 'chatbot', label: 'Support', icon: MessageCircle },
  ];

  const renderPage = () => {
    switch (currentPage) {
      case 'welcome':
        return <WelcomePage onNavigate={setCurrentPage} />;
      case 'auth':
        return <AuthPage onLogin={handleLogin} onBack={() => setCurrentPage('welcome')} />;
      case 'faq':
        return <FAQPage user={user} onComplete={() => setCurrentPage('dashboard')} onSkip={() => setCurrentPage('dashboard')} />;
      case 'dashboard':
        return <Dashboard user={user} onNavigate={setCurrentPage} />;
      case 'profile':
        return <Profile user={user} onUpdate={setUser} />;
      case 'treatments':
        return <TreatmentDetails user={user} onBook={() => setCurrentPage('dashboard')} />;
      case 'inventory':
        return <Inventory />;
      case 'education':
        return <Education />;
      case 'chatbot':
        return <Chatbot />;
      default:
        return <WelcomePage onNavigate={setCurrentPage} />;
    }
  };

  if (!user || currentPage === 'welcome' || currentPage === 'auth' || currentPage === 'faq') {
    return <div className="min-h-screen">{renderPage()}</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <Leaf className="h-8 w-8 text-green-600" />
              <h1 className="text-xl font-bold text-green-800">AyurVeda Care</h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentPage(item.id)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                      currentPage === item.id
                        ? 'bg-green-100 text-green-700'
                        : 'text-gray-600 hover:bg-green-50 hover:text-green-600'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-600 hover:text-green-600 transition-colors">
                <Bell className="h-6 w-6" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  2
                </span>
              </button>
              <button
                onClick={handleLogout}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Logout
              </button>
              <button
                className="md:hidden p-2"
                onClick={() => setShowMobileMenu(!showMobileMenu)}
              >
                {showMobileMenu ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {showMobileMenu && (
          <div className="md:hidden border-t bg-white/95 backdrop-blur-md">
            <div className="px-4 py-2 space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentPage(item.id);
                      setShowMobileMenu(false);
                    }}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-all ${
                      currentPage === item.id
                        ? 'bg-green-100 text-green-700'
                        : 'text-gray-600 hover:bg-green-50'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;