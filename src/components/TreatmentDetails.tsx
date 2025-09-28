import React, { useState } from 'react';
import { ArrowLeft, Star, Clock, MapPin, Phone, Calendar, Check } from 'lucide-react';

interface TreatmentDetailsProps {
  user: any;
  onBook: () => void;
}

const TreatmentDetails: React.FC<TreatmentDetailsProps> = ({ user, onBook }) => {
  const [selectedTreatment, setSelectedTreatment] = useState<string | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [showBookingForm, setShowBookingForm] = useState(false);

  const treatments = [
    {
      id: 'vamana',
      name: 'Vamana (Therapeutic Vomiting)',
      description: 'A purification therapy that eliminates excess Kapha dosha from the body through controlled vomiting.',
      benefits: ['Removes excess mucus', 'Treats respiratory disorders', 'Improves metabolism', 'Balances Kapha dosha'],
      duration: '5-7 days',
      price: '$800-1200',
      image: 'https://images.pexels.com/photos/3823488/pexels-photo-3823488.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
    },
    {
      id: 'virechana',
      name: 'Virechana (Purgation)',
      description: 'Controlled purgation therapy that eliminates excess Pitta dosha and toxins from the digestive system.',
      benefits: ['Detoxifies liver', 'Balances Pitta dosha', 'Improves digestion', 'Treats skin disorders'],
      duration: '3-5 days',
      price: '$600-900',
      image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
    },
    {
      id: 'basti',
      name: 'Basti (Medicated Enema)',
      description: 'Therapeutic enema using herbal decoctions and oils to cleanse and nourish the colon.',
      benefits: ['Treats Vata disorders', 'Improves joint health', 'Enhances immunity', 'Balances nervous system'],
      duration: '8-30 days',
      price: '$1000-2000',
      image: 'https://images.pexels.com/photos/6621403/pexels-photo-6621403.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
    },
    {
      id: 'nasya',
      name: 'Nasya (Nasal Administration)',
      description: 'Administration of medicated oils or powders through the nasal passages to treat head and neck disorders.',
      benefits: ['Treats sinusitis', 'Improves mental clarity', 'Relieves headaches', 'Balances upper body Vata'],
      duration: '7-14 days',
      price: '$400-700',
      image: 'https://images.pexels.com/photos/5240678/pexels-photo-5240678.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
    },
    {
      id: 'raktamokshana',
      name: 'Raktamokshana (Bloodletting)',
      description: 'Controlled bloodletting therapy to purify blood and treat various skin and blood disorders.',
      benefits: ['Purifies blood', 'Treats skin diseases', 'Reduces inflammation', 'Balances Pitta in blood'],
      duration: '1-3 sessions',
      price: '$300-500',
      image: 'https://images.pexels.com/photos/5473955/pexels-photo-5473955.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
    },
  ];

  const doctors = [
    {
      id: '1',
      name: 'Dr. Priya Sharma',
      specialization: 'Panchakarma Specialist',
      experience: '15 years',
      rating: 4.9,
      expertise: ['Vamana', 'Virechana', 'Basti'],
      image: 'https://images.pexels.com/photos/5452274/pexels-photo-5452274.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      availability: ['9:00 AM', '11:00 AM', '2:00 PM', '4:00 PM'],
      contact: '+91 98765 43210',
    },
    {
      id: '2',
      name: 'Dr. Rajesh Kumar',
      specialization: 'Vata Dosha Expert',
      experience: '12 years',
      rating: 4.8,
      expertise: ['Basti', 'Nasya', 'Raktamokshana'],
      image: 'https://images.pexels.com/photos/6749778/pexels-photo-6749778.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      availability: ['10:00 AM', '1:00 PM', '3:00 PM', '5:00 PM'],
      contact: '+91 87654 32109',
    },
    {
      id: '3',
      name: 'Dr. Meera Patel',
      specialization: 'Detox & Rejuvenation',
      experience: '10 years',
      rating: 4.9,
      expertise: ['Virechana', 'Nasya', 'Vamana'],
      image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      availability: ['9:30 AM', '12:00 PM', '2:30 PM', '4:30 PM'],
      contact: '+91 76543 21098',
    },
  ];

  const handleBooking = () => {
    if (!selectedTreatment || !selectedDoctor || !selectedDate || !selectedTime) return;

    const treatment = treatments.find(t => t.id === selectedTreatment);
    const doctor = doctors.find(d => d.id === selectedDoctor);
    
    const bookingId = `AYU${Date.now().toString().slice(-6)}`;
    
    const booking = {
      id: bookingId,
      treatmentType: treatment?.name || '',
      doctorId: selectedDoctor,
      doctorName: doctor?.name || '',
      date: selectedDate,
      time: selectedTime,
      status: 'pending',
      contactInfo: `Receptionist: +91 99999 88888\nBooking ID: ${bookingId}`,
      price: treatment?.price || '',
    };

    // In a real app, this would be saved to a backend
    const updatedUser = {
      ...user,
      bookings: [...(user.bookings || []), booking]
    };
    
    localStorage.setItem('ayurveda_user', JSON.stringify(updatedUser));
    
    alert(`Booking confirmed!\n\nBooking ID: ${bookingId}\nTreatment: ${treatment?.name}\nDoctor: ${doctor?.name}\nDate: ${selectedDate}\nTime: ${selectedTime}\n\nFor payment and further details, contact:\nReceptionist: +91 99999 88888`);
    
    onBook();
  };

  if (showBookingForm) {
    const treatment = treatments.find(t => t.id === selectedTreatment);
    const doctor = doctors.find(d => d.id === selectedDoctor);

    return (
      <div className="max-w-2xl mx-auto">
        <button
          onClick={() => setShowBookingForm(false)}
          className="flex items-center space-x-2 text-green-600 hover:text-green-700 mb-6 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to Treatment Selection</span>
        </button>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Complete Your Booking</h2>

          <div className="space-y-6">
            {/* Selected Treatment */}
            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="font-semibold text-gray-800">Selected Treatment</h3>
              <p className="text-gray-600">{treatment?.name}</p>
              <p className="text-sm text-gray-500">{treatment?.duration} • {treatment?.price}</p>
            </div>

            {/* Selected Doctor */}
            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="font-semibold text-gray-800">Selected Doctor</h3>
              <p className="text-gray-600">{doctor?.name}</p>
              <p className="text-sm text-gray-500">{doctor?.specialization}</p>
            </div>

            {/* Date Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            {/* Time Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Time</label>
              <div className="grid grid-cols-2 gap-3">
                {doctor?.availability.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`p-3 border rounded-lg text-center transition-all ${
                      selectedTime === time
                        ? 'border-green-500 bg-green-50 text-green-700'
                        : 'border-gray-300 hover:border-green-300'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h4 className="font-semibold text-yellow-800 mb-2">Important Information</h4>
              <p className="text-yellow-700 text-sm">
                After booking, our receptionist will contact you within 2 hours for payment confirmation and detailed instructions.
              </p>
              <p className="text-yellow-700 text-sm mt-2">
                <Phone className="inline h-4 w-4 mr-1" />
                Receptionist: +91 99999 88888
              </p>
            </div>

            <button
              onClick={handleBooking}
              disabled={!selectedDate || !selectedTime}
              className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-3 rounded-lg font-semibold transition-colors"
            >
              Confirm Booking
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Panchakarma Treatments</h1>
        <p className="text-gray-600">Choose from our authentic Ayurvedic purification therapies</p>
      </div>

      {/* Treatment Selection */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {treatments.map((treatment) => (
          <div
            key={treatment.id}
            className={`bg-white rounded-xl shadow-lg overflow-hidden transition-all transform hover:scale-105 cursor-pointer ${
              selectedTreatment === treatment.id ? 'ring-4 ring-green-500' : ''
            }`}
            onClick={() => setSelectedTreatment(treatment.id)}
          >
            <img
              src={treatment.image}
              alt={treatment.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-semibold text-gray-800">{treatment.name}</h3>
                {selectedTreatment === treatment.id && (
                  <Check className="h-6 w-6 text-green-600" />
                )}
              </div>
              <p className="text-gray-600 mb-4 text-sm leading-relaxed">{treatment.description}</p>
              
              <div className="space-y-3 mb-4">
                <div className="flex items-center text-sm text-gray-500">
                  <Clock className="h-4 w-4 mr-2" />
                  <span>Duration: {treatment.duration}</span>
                </div>
                <div className="flex items-center text-sm text-green-600 font-semibold">
                  <span>Price: {treatment.price}</span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="font-semibold text-gray-800 mb-2">Benefits:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  {treatment.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-green-500 mr-2">•</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Doctor Selection */}
      {selectedTreatment && (
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Select Your Specialist</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {doctors
              .filter(doctor => {
                const treatment = treatments.find(t => t.id === selectedTreatment);
                return doctor.expertise.includes(treatment?.id || '');
              })
              .map((doctor) => (
                <div
                  key={doctor.id}
                  className={`border-2 rounded-xl p-6 cursor-pointer transition-all hover:shadow-lg ${
                    selectedDoctor === doctor.id ? 'border-green-500 bg-green-50' : 'border-gray-200'
                  }`}
                  onClick={() => setSelectedDoctor(doctor.id)}
                >
                  <div className="text-center mb-4">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="w-20 h-20 rounded-full mx-auto mb-3 object-cover"
                    />
                    <h3 className="font-semibold text-gray-800">{doctor.name}</h3>
                    <p className="text-green-600 text-sm">{doctor.specialization}</p>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Experience:</span>
                      <span className="font-medium">{doctor.experience}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Rating:</span>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="font-medium">{doctor.rating}</span>
                      </div>
                    </div>
                    <div className="text-gray-600">
                      <Phone className="inline h-4 w-4 mr-1" />
                      <span className="text-xs">{doctor.contact}</span>
                    </div>
                  </div>

                  {selectedDoctor === doctor.id && (
                    <Check className="h-6 w-6 text-green-600 mx-auto mt-4" />
                  )}
                </div>
              ))}
          </div>

          {selectedDoctor && (
            <div className="mt-8 text-center">
              <button
                onClick={() => setShowBookingForm(true)}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Proceed to Booking
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TreatmentDetails;