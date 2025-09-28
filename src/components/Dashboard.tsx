import React, { useState } from 'react';
import { Calendar, Clock, User, Star, ChevronRight, Plus } from 'lucide-react';

interface DashboardProps {
  user: any;
  onNavigate: (page: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onNavigate }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const doctors = [
    {
      id: '1',
      name: 'Dr. Priya Sharma',
      specialization: 'Panchakarma Specialist',
      experience: '15 years',
      rating: 4.9,
      image: 'https://img.freepik.com/premium-photo/indian-female-doctor-portrait-south-indian-young-lady-doctor-holding-stethoscope-hand_527904-1841.jpg?w=740',
      availability: ['9:00 AM', '11:00 AM', '2:00 PM', '4:00 PM'],
    },
    {
      id: '2',
      name: 'Dr. Rajesh Kumar',
      specialization: 'Vata Dosha Expert',
      experience: '12 years',
      rating: 4.8,
      image: 'https://images.pexels.com/photos/6749778/pexels-photo-6749778.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      availability: ['10:00 AM', '1:00 PM', '3:00 PM', '5:00 PM'],
    },
    {
      id: '3',
      name: 'Dr. Meera Patel',
      specialization: 'Detox & Rejuvenation',
      experience: '10 years',
      rating: 4.9,
      image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      availability: ['9:30 AM', '12:00 PM', '2:30 PM', '4:30 PM'],
    },
  ];

  const upcomingBookings = user?.bookings?.filter((booking: any) => booking.status !== 'completed') || [];
  const recentBookings = user?.bookings?.filter((booking: any) => booking.status === 'completed').slice(0, 3) || [];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
            <p className="text-green-100">Continue your journey to holistic wellness</p>
          </div>
          <div className="text-right">
            <p className="text-green-200 text-sm">Your Dosha</p>
            <p className="text-xl font-semibold capitalize">{user?.bodyType || 'Not assessed'}</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Bookings', value: user?.bookings?.length || 0, icon: Calendar, color: 'text-blue-600' },
          { label: 'Upcoming Sessions', value: upcomingBookings.length, icon: Clock, color: 'text-green-600' },
          { label: 'Completed', value: recentBookings.length, icon: Star, color: 'text-purple-600' },
          { label: 'Wellness Score', value: '85%', icon: User, color: 'text-orange-600' },
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                </div>
                <Icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Upcoming Bookings */}
      {upcomingBookings.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-xl font-semibold text-gray-800">Upcoming Sessions</h2>
          </div>
          <div className="divide-y">
            {upcomingBookings.map((booking: any, index: number) => (
              <div key={index} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="bg-green-100 rounded-lg p-3">
                    <Calendar className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{booking.treatmentType}</h3>
                    <p className="text-gray-600">{booking.date} at {booking.time}</p>
                    <p className="text-sm text-green-600">Booking ID: {booking.id}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  booking.status === 'confirmed' 
                    ? 'bg-green-100 text-green-700'
                    : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {booking.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Doctor Profiles */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800">Our Specialists</h2>
          <button
            onClick={() => onNavigate('treatments')}
            className="text-green-600 hover:text-green-700 font-medium flex items-center space-x-1"
          >
            <span>View All</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x">
          {doctors.map((doctor) => (
            <div key={doctor.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="text-center mb-4">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-20 h-20 rounded-full mx-auto mb-3 object-cover"
                />
                <h3 className="font-semibold text-gray-800">{doctor.name}</h3>
                <p className="text-green-600 text-sm">{doctor.specialization}</p>
              </div>
              
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Experience:</span>
                  <span className="font-medium">{doctor.experience}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Rating:</span>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="font-medium">{doctor.rating}</span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={() => onNavigate('treatments')}
                className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-medium transition-colors"
              >
                Book Consultation
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <button
          onClick={() => onNavigate('treatments')}
          className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
        >
          <div className="flex items-center justify-between">
            <div className="text-left">
              <h3 className="text-lg font-semibold mb-1">Book New Treatment</h3>
              <p className="text-green-100 text-sm">Explore Panchakarma options</p>
            </div>
            <Plus className="h-8 w-8" />
          </div>
        </button>

        <button
          onClick={() => onNavigate('education')}
          className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
        >
          <div className="flex items-center justify-between">
            <div className="text-left">
              <h3 className="text-lg font-semibold mb-1">Learn Ayurveda</h3>
              <p className="text-blue-100 text-sm">Educational resources</p>
            </div>
            <ChevronRight className="h-8 w-8" />
          </div>
        </button>
      </div>
    </div>
  );
};

export default Dashboard;