import React, { useState } from 'react';
import { BookOpen, Play, Download, Star, Clock, User } from 'lucide-react';

const Education: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const educationalContent = [
    {
      id: '1',
      title: 'Introduction to Ayurveda',
      category: 'Basics',
      type: 'article',
      duration: '10 min read',
      rating: 4.8,
      author: 'Dr. Priya Sharma',
      description: 'Learn the fundamental principles of Ayurvedic medicine and its holistic approach to health.',
      image: 'https://images.pexels.com/photos/3823488/pexels-photo-3823488.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      content: 'Ayurveda, the ancient science of life, offers a comprehensive system of healthcare...',
    },
    {
      id: '2',
      title: 'Understanding Your Dosha',
      category: 'Doshas',
      type: 'video',
      duration: '15 minutes',
      rating: 4.9,
      author: 'Dr. Rajesh Kumar',
      description: 'Discover your unique body constitution and how it affects your health and well-being.',
      image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      content: 'The three doshas - Vata, Pitta, and Kapha - form the foundation of Ayurvedic diagnosis...',
    },
    {
      id: '3',
      title: 'Panchakarma: Complete Guide',
      category: 'Treatments',
      type: 'guide',
      duration: '25 min read',
      rating: 4.7,
      author: 'Dr. Meera Patel',
      description: 'Comprehensive guide to Panchakarma treatments and their therapeutic benefits.',
      image: 'https://images.pexels.com/photos/6621403/pexels-photo-6621403.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      content: 'Panchakarma represents the pinnacle of Ayurvedic detoxification and rejuvenation...',
    },
    {
      id: '4',
      title: 'Ayurvedic Diet Guidelines',
      category: 'Nutrition',
      type: 'article',
      duration: '12 min read',
      rating: 4.6,
      author: 'Dr. Priya Sharma',
      description: 'Learn how to eat according to your dosha for optimal health and digestion.',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      content: 'Food is medicine in Ayurveda. Understanding how different foods affect your dosha...',
    },
    {
      id: '5',
      title: 'Meditation and Pranayama',
      category: 'Yoga',
      type: 'video',
      duration: '20 minutes',
      rating: 4.9,
      author: 'Yogi Ramesh',
      description: 'Practice breathing techniques and meditation for mental clarity and spiritual growth.',
      image: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      content: 'Pranayama and meditation are essential practices for balancing the mind and consciousness...',
    },
    {
      id: '6',
      title: 'Herbal Medicines Guide',
      category: 'Herbs',
      type: 'guide',
      duration: '18 min read',
      rating: 4.5,
      author: 'Dr. Rajesh Kumar',
      description: 'Explore common Ayurvedic herbs and their therapeutic properties.',
      image: 'https://images.pexels.com/photos/4202325/pexels-photo-4202325.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      content: 'Ayurvedic pharmacology utilizes thousands of medicinal plants, each with specific properties...',
    },
  ];

  const categories = ['all', ...new Set(educationalContent.map(item => item.category))];

  const filteredContent = educationalContent.filter(item => 
    selectedCategory === 'all' || item.category === selectedCategory
  );

  const [selectedContent, setSelectedContent] = useState<any>(null);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Play className="h-5 w-5 text-red-600" />;
      case 'guide':
        return <Download className="h-5 w-5 text-blue-600" />;
      default:
        return <BookOpen className="h-5 w-5 text-green-600" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'video':
        return 'bg-red-100 text-red-700';
      case 'guide':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-green-100 text-green-700';
    }
  };

  if (selectedContent) {
    return (
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => setSelectedContent(null)}
          className="mb-6 text-green-600 hover:text-green-700 font-medium"
        >
          ← Back to Education
        </button>

        <article className="bg-white rounded-xl shadow-lg overflow-hidden">
          <img
            src={selectedContent.image}
            alt={selectedContent.title}
            className="w-full h-64 object-cover"
          />
          
          <div className="p-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                {getTypeIcon(selectedContent.type)}
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(selectedContent.type)}`}>
                  {selectedContent.type}
                </span>
              </div>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {selectedContent.duration}
                </span>
                <span className="flex items-center">
                  <User className="h-4 w-4 mr-1" />
                  {selectedContent.author}
                </span>
                <span className="flex items-center">
                  <Star className="h-4 w-4 mr-1 text-yellow-400 fill-current" />
                  {selectedContent.rating}
                </span>
              </div>
            </div>

            <h1 className="text-3xl font-bold text-gray-800 mb-4">{selectedContent.title}</h1>
            <p className="text-gray-600 mb-8 text-lg leading-relaxed">{selectedContent.description}</p>

            <div className="prose max-w-none">
              <div className="bg-green-50 border-l-4 border-green-500 p-6 mb-8">
                <p className="text-gray-700 leading-relaxed">{selectedContent.content}</p>
              </div>

              {selectedContent.type === 'video' && (
                <div className="bg-gray-100 rounded-lg p-8 text-center mb-8">
                  <Play className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Video content would be embedded here</p>
                  <button className="mt-4 bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                    Play Video
                  </button>
                </div>
              )}

              <div className="space-y-6 text-gray-700 leading-relaxed">
                <p>
                  This comprehensive content provides detailed information about {selectedContent.title.toLowerCase()}, 
                  offering practical insights and traditional wisdom for modern wellness applications.
                </p>

                <h3 className="text-xl font-semibold text-gray-800 mt-8 mb-4">Key Takeaways</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>Understanding the fundamental principles and concepts</li>
                  <li>Practical applications in daily life</li>
                  <li>Traditional wisdom backed by modern research</li>
                  <li>Step-by-step guidance for implementation</li>
                </ul>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-8">
                  <h4 className="font-semibold text-blue-800 mb-2">Expert Tip</h4>
                  <p className="text-blue-700">
                    Always consult with a qualified Ayurvedic practitioner before implementing new treatments 
                    or making significant changes to your wellness routine.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Ayurveda Education Center</h1>
        <p className="text-gray-600">Expand your knowledge of traditional healing wisdom</p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-3">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full font-medium transition-colors ${
              selectedCategory === category
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-green-100 hover:text-green-700'
            }`}
          >
            {category === 'all' ? 'All Topics' : category}
          </button>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredContent.map(content => (
          <div
            key={content.id}
            className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-105"
            onClick={() => setSelectedContent(content)}
          >
            <img
              src={content.image}
              alt={content.title}
              className="w-full h-48 object-cover"
            />
            
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  {getTypeIcon(content.type)}
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(content.type)}`}>
                    {content.type}
                  </span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium text-gray-600">{content.rating}</span>
                </div>
              </div>

              <h3 className="font-semibold text-gray-800 mb-2 text-lg">{content.title}</h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-3">{content.description}</p>
              
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {content.duration}
                </span>
                <span className="flex items-center">
                  <User className="h-4 w-4 mr-1" />
                  {content.author}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Featured Section */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-8 text-white">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-bold mb-4">Start Your Ayurvedic Journey</h2>
          <p className="text-green-100 mb-6 leading-relaxed">
            Dive deep into the ancient wisdom of Ayurveda with our comprehensive educational resources. 
            From basic principles to advanced treatments, learn from certified practitioners and expand 
            your understanding of holistic health.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-md px-6 py-3 rounded-lg font-medium transition-all">
              Download Study Guide
            </button>
            <button className="bg-white text-green-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-medium transition-colors">
              Schedule Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;