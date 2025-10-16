'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LoginForm from './(pages)/Loginform/pages';
import GetLocationClient from '@/components/location';
import UseDeviceStatus from '@/components/statusdevice';

interface DeviceStatus {
  online: boolean;
  connection?: {
    downlink: number;
    effectiveType: string;
    rtt: number;
  };
  battery?: {
    level: number;
    charging: boolean;
  };
}


// ===== CONFIGURATION DATA =====
const services = [
  {
    icon: '👮',
    title: 'Police Assistance',
    description: 'Immediate response to crimes, accidents, and safety concerns. Trained officers ready to assist 24/7.',
  },
  {
    icon: '🏥',
    title: 'Medical Emergency',
    description: 'Fast ambulance dispatch and medical aid for injuries, illnesses, or health crises.',
  },
  {
    icon: '🚒',
    title: 'Fire & Rescue',
    description: 'Expert fire suppression, rescue operations, and hazard mitigation for property protection.',
  },
  {
    icon: '⚡',
    title: 'Rapid Response',
    description: 'Quick deployment teams for urgent situations requiring immediate attention.',
  }
];

const features = [
  {
    icon: '📍',
    title: 'Precision Dispatch',
    description: 'AI-powered location tracking ensures the nearest responders reach you instantly.'
  },
  {
    icon: '🔒',
    title: 'Secure Communications',
    description: 'End-to-end encrypted calls and messages protect your privacy and data.'
  },
  {
    icon: '🤖',
    title: 'AI Assistance',
    description: 'Smart AI systems coordinate between departments for optimal response times.'
  },
  {
    icon: '📊',
    title: 'Real-time Analytics',
    description: 'Live tracking and data analysis to improve emergency response efficiency.'
  }
];

const stats = [
  { number: '2.5M+', label: 'Lives Saved', icon: '💙' },
  { number: '45s', label: 'Avg Response', icon: '⚡' },
  { number: '99.9%', label: 'Reliability', icon: '🛡️' },
  { number: '500+', label: 'Cities Served', icon: '🏙️' }
];

const testimonials = [
  {
    name: 'Dr. Sarah Johnson',
    role: 'Emergency Physician',
    content: 'The AI coordination has reduced response times by 40%. Revolutionary for emergency care.',
    avatar: '👩‍⚕️',
    rating: 5
  },
  {
    name: 'Mike Chen',
    role: 'Police Commissioner',
    content: 'Real-time coordination between departments has transformed our emergency response capabilities.',
    avatar: '👨‍💼',
    rating: 5
  },
  {
    name: 'Emma Rodriguez',
    role: 'Fire Chief',
    content: 'The predictive analytics help us deploy resources more effectively during crises.',
    avatar: '👩‍🚒',
    rating: 5
  }
];

export default function EmergencyResponse() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [emergencyType, setEmergencyType] = useState('');
  const [status, setStatus] = useState<DeviceStatus>({
    online: navigator.onLine,
  });
  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'light' || (!savedTheme && !systemPrefersDark)) {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    } else {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('theme', newDarkMode ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', newDarkMode);
  };

  const handleEmergencySelect = (type: string) => {
    setEmergencyType(type);
    setIsChatOpen(true);
  };

  useEffect(() => {
    console.log(status);
  }, [status]);
  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
      </div>
    );
  }

  return (

    <div className={`min-h-screen font-sans transition-all duration-500 ${
      darkMode 
        ? "bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-950 text-white" 
        : "bg-gradient-to-br from-blue-50 via-cyan-50 to-sky-100 text-gray-900"
    }`}>
      <GetLocationClient />
      <UseDeviceStatus setStatus={setStatus}/>

      {/* Theme Toggle */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleDarkMode}
        className={`fixed top-6 right-6 z-50 p-3 rounded-full shadow-xl border-2 font-semibold text-sm ${
          darkMode 
            ? "bg-cyan-500 text-gray-900 border-cyan-400 shadow-cyan-500/50 hover:bg-cyan-400" 
            : "bg-blue-600 text-white border-blue-500 shadow-blue-500/50 hover:bg-blue-500"
        }`}
      >
        {darkMode ? "☀ Light" : "🌙 Dark"}
      </motion.button>

      {/* Navigation */}
      <nav className={`sticky top-0 z-40 transition-all duration-500 backdrop-blur-lg ${
        darkMode 
          ? "bg-gray-800/90 border-b border-cyan-500 shadow-2xl shadow-cyan-500/20" 
          : "bg-white/95 border-b border-blue-500 shadow-2xl shadow-blue-500/20"
      }`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className={`font-bold text-2xl flex items-center gap-3 ${
              darkMode ? "text-cyan-400" : "text-blue-600"
            }`}
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              darkMode ? "bg-cyan-500" : "bg-blue-600"
            }`}>
              <span className="text-white font-bold">911</span>
            </div>
            Emergency Response AI
          </motion.div>
          
          <div className="hidden md:flex space-x-6 text-lg font-semibold">
            {['Home', 'Services', 'Features', 'Stats', 'Testimonials' , 'Login'].map((item) => (
              <motion.a
                key={item}
                whileHover={{ y: -2 }}
                href={`${item=="Login"?"/":"#"}${item.toLowerCase()}`}
                className={`px-4 py-2 rounded-xl transition-all ${
                  darkMode 
                    ? "hover:bg-cyan-500/20 hover:text-cyan-300" 
                    : "hover:bg-blue-500/20 hover:text-blue-700"
                }`}
              >
                {item}
              </motion.a>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsChatOpen(true)}
            className={`px-6 py-3 rounded-xl font-semibold shadow-lg transition-all flex items-center gap-2 ${
              darkMode 
                ? "bg-cyan-600 hover:bg-cyan-500 text-white" 
                : "bg-blue-600 hover:bg-blue-500 text-white"
            }`}
          >
            <span>🚨</span>
            Emergency
          </motion.button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>

        <div className="relative max-w-6xl mx-auto text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <div className={`inline-flex items-center px-6 py-3 rounded-full border-2 ${
              darkMode 
                ? "bg-cyan-500/10 border-cyan-500/30 text-cyan-300" 
                : "bg-blue-500/10 border-blue-500/30 text-blue-600"
            } mb-6 backdrop-blur-sm`}>
              <span className={`w-3 h-3 rounded-full mr-3 animate-pulse ${
                darkMode ? "bg-cyan-400" : "bg-blue-500"
              }`}></span>
              🕒 24/7 Emergency Services Available
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={`text-6xl md:text-7xl font-bold mb-6 leading-tight ${
              darkMode ? "text-cyan-400" : "text-blue-600"
            }`}
          >
            AI-Powered
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              911 Emergency
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className={`text-2xl md:text-3xl mb-8 max-w-4xl mx-auto leading-relaxed ${
              darkMode ? "text-cyan-100" : "text-blue-800"
            }`}
          >
            Advanced emergency dispatch system connecting you with life-saving services in seconds. 
            <span className={`font-semibold ${darkMode ? "text-cyan-300" : "text-blue-600"}`}> Your safety is our mission.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsChatOpen(true)}
              className={`px-12 py-4 rounded-2xl text-lg font-bold shadow-2xl transition-all border-2 ${
                darkMode 
                  ? "bg-cyan-600 hover:bg-cyan-500 border-cyan-400 shadow-cyan-500/30 text-white" 
                  : "bg-blue-600 hover:bg-blue-500 border-blue-400 shadow-blue-500/30 text-white"
              }`}
            >
              🚨 Get Emergency Help
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-10 py-4 rounded-2xl font-semibold border-2 backdrop-blur-sm transition-all ${
                darkMode 
                  ? "bg-gray-800/80 text-gray-200 border-gray-600 hover:bg-gray-700" 
                  : "bg-white/80 text-gray-700 border-gray-300 hover:bg-white"
              }`}
            >
              Learn About Our System
            </motion.button>
          </motion.div>

          {/* Emergency Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
          >
            {services.map((service, index) => (
              <motion.button
                key={service.title}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleEmergencySelect(service.title)}
                className={`p-4 rounded-2xl border-2 backdrop-blur-sm transition-all text-left ${
                  darkMode 
                    ? "bg-gray-800/50 border-cyan-500/30 hover:border-cyan-400 hover:bg-gray-700/50" 
                    : "bg-white/60 border-blue-400/30 hover:border-blue-500 hover:bg-white/80"
                }`}
              >
                <div className="text-2xl mb-2">{service.icon}</div>
                <div className={`font-semibold text-sm ${
                  darkMode ? "text-cyan-300" : "text-blue-600"
                }`}>
                  {service.title}
                </div>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={`py-20 px-6 ${
        darkMode ? "bg-gray-800/30" : "bg-white/50"
      }`}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-5xl md:text-6xl font-bold mb-6 ${
              darkMode ? "text-cyan-400" : "text-blue-600"
            }`}>
              Emergency Services
            </h2>
            <p className={`text-xl max-w-2xl mx-auto ${
              darkMode ? "text-cyan-100" : "text-blue-800"
            }`}>
              Comprehensive emergency response services powered by advanced AI coordination.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`p-8 rounded-3xl border-2 backdrop-blur-sm transition-all hover:shadow-2xl ${
                  darkMode 
                    ? "bg-gray-800/40 border-cyan-500/20 hover:border-cyan-400" 
                    : "bg-white/70 border-blue-400/20 hover:border-blue-500"
                }`}
              >
                <div className={`text-4xl mb-6 p-4 rounded-2xl inline-block ${
                  darkMode ? "bg-cyan-500/20" : "bg-blue-500/20"
                }`}>
                  {service.icon}
                </div>
                <h3 className={`text-2xl font-bold mb-4 ${
                  darkMode ? "text-cyan-300" : "text-blue-600"
                }`}>
                  {service.title}
                </h3>
                <p className={`leading-relaxed ${
                  darkMode ? "text-cyan-100" : "text-blue-800"
                }`}>
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className={`py-20 px-6 ${
        darkMode ? "bg-gray-900/50" : "bg-blue-50/50"
      }`}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-5xl md:text-6xl font-bold mb-6 ${
              darkMode ? "text-cyan-400" : "text-blue-600"
            }`}>
              Advanced Features
            </h2>
            <p className={`text-xl max-w-2xl mx-auto ${
              darkMode ? "text-cyan-100" : "text-blue-800"
            }`}>
              Cutting-edge technology ensuring fastest and most efficient emergency response.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className={`w-24 h-24 mx-auto mb-6 rounded-3xl flex items-center justify-center text-3xl transform group-hover:scale-110 transition-all duration-500 shadow-2xl ${
                  darkMode 
                    ? "bg-cyan-600 text-white" 
                    : "bg-blue-600 text-white"
                }`}>
                  {feature.icon}
                </div>
                <h3 className={`text-2xl font-bold mb-4 ${
                  darkMode ? "text-cyan-300" : "text-blue-600"
                }`}>
                  {feature.title}
                </h3>
                <p className={`text-lg leading-relaxed ${
                  darkMode ? "text-cyan-100" : "text-blue-800"
                }`}>
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section id="stats" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-5xl md:text-6xl font-bold mb-6 ${
              darkMode ? "text-cyan-400" : "text-blue-600"
            }`}>
              Trusted Performance
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className={`text-4xl mb-6 transform group-hover:scale-110 transition-transform duration-500 ${
                  darkMode ? "text-cyan-400" : "text-blue-500"
                }`}>
                  {stat.icon}
                </div>
                <div className={`text-5xl md:text-6xl font-bold mb-3 ${
                  darkMode ? "text-cyan-400" : "text-blue-600"
                }`}>
                  {stat.number}
                </div>
                <div className={`text-xl font-semibold ${
                  darkMode ? "text-cyan-200" : "text-blue-800"
                }`}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className={`py-20 px-6 ${
        darkMode 
          ? "bg-gradient-to-br from-gray-800 to-gray-900" 
          : "bg-gradient-to-br from-blue-100 to-cyan-100"
      }`}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-5xl md:text-6xl font-bold mb-6 ${
              darkMode ? "text-cyan-400" : "text-blue-600"
            }`}>
              Professional Endorsements
            </h2>
            <p className={`text-xl max-w-2xl mx-auto ${
              darkMode ? "text-cyan-100" : "text-blue-800"
            }`}>
              Trusted by emergency professionals and first responders nationwide.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`p-8 rounded-3xl border-2 backdrop-blur-sm transition-all ${
                  darkMode 
                    ? "bg-gray-700/50 border-cyan-500/30 hover:border-cyan-400" 
                    : "bg-white/80 border-blue-400/30 hover:border-blue-500"
                }`}
              >
                <div className="flex items-center mb-6">
                  <div className="text-4xl mr-4">{testimonial.avatar}</div>
                  <div>
                    <h3 className={`font-bold text-xl ${
                      darkMode ? "text-cyan-300" : "text-blue-600"
                    }`}>
                      {testimonial.name}
                    </h3>
                    <p className={`text-sm ${
                      darkMode ? "text-cyan-400" : "text-blue-500"
                    }`}>
                      {testimonial.role}
                    </p>
                  </div>
                </div>
                <p className={`text-lg leading-relaxed mb-6 italic ${
                  darkMode ? "text-cyan-100" : "text-blue-800"
                }`}>
                  "{testimonial.content}"
                </p>
                <div className="flex text-cyan-400 text-xl">
                  {'★'.repeat(testimonial.rating)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`border-t-2 py-16 px-6 backdrop-blur-lg ${
        darkMode 
          ? "bg-gray-800/80 border-cyan-500/30" 
          : "bg-white/90 border-blue-500/30"
      }`}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="text-center md:text-left">
            <h3 className={`text-2xl font-bold mb-6 ${
              darkMode ? "text-cyan-400" : "text-blue-600"
            }`}>
              🚨 Emergency Response AI
            </h3>
            <p className={`text-lg ${
              darkMode ? "text-cyan-100" : "text-blue-800"
            }`}>
              Advanced AI-powered emergency dispatch system for faster, smarter response.
            </p>
          </div>

          <div className="text-center">
            <h3 className={`text-2xl font-bold mb-6 ${
              darkMode ? "text-cyan-400" : "text-blue-600"
            }`}>
              📞 Contact
            </h3>
            <div className="space-y-3">
              <p className={`text-lg font-semibold ${
                darkMode ? "text-cyan-300" : "text-blue-600"
              }`}>
                Emergency: 911
              </p>
              <p className={`text-lg ${
                darkMode ? "text-cyan-100" : "text-blue-800"
              }`}>
                Non-Emergency: (555) 123-HELP
              </p>
            </div>
          </div>

          <div className="text-center">
            <h3 className={`text-2xl font-bold mb-6 ${
              darkMode ? "text-cyan-400" : "text-blue-600"
            }`}>
              🔗 Quick Links
            </h3>
            <ul className="space-y-3">
              {['Home', 'Services', 'Features', 'Stats', 'Testimonials'].map((item) => (
                <motion.li key={item} whileHover={{ x: 5 }}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className={`text-lg font-medium transition-all ${
                      darkMode 
                        ? "text-cyan-100 hover:text-cyan-300" 
                        : "text-blue-800 hover:text-blue-600"
                    }`}
                  >
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="text-center md:text-right">
            <h3 className={`text-2xl font-bold mb-6 ${
              darkMode ? "text-cyan-400" : "text-blue-600"
            }`}>
              🌐 Connect
            </h3>
            <p className={`text-lg mb-2 ${
              darkMode ? "text-cyan-100" : "text-blue-800"
            }`}>
              &copy; {new Date().getFullYear()} Emergency Response AI
            </p>
            <p className={`text-md ${
              darkMode ? "text-cyan-200/80" : "text-blue-600/80"
            }`}>
              Built with 💙 for community safety
            </p>
          </div>
        </div>
      </footer>

      {/* Enhanced Chat Modal */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-end justify-end p-6 z-50"
            onClick={() => setIsChatOpen(false)}
          >
            <motion.div
              initial={{ x: "100%", scale: 0.9 }}
              animate={{ x: 0, scale: 1 }}
              exit={{ x: "100%", scale: 0.9 }}
              transition={{ type: "spring", damping: 25 }}
              className={`rounded-3xl p-8 w-full max-w-md border-2 shadow-2xl ${
                darkMode 
                  ? "bg-gray-800 border-cyan-500 shadow-cyan-500/30" 
                  : "bg-white border-blue-500 shadow-blue-500/30"
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={`flex justify-between items-center border-b-2 pb-6 mb-6 ${
                darkMode ? "border-cyan-500/30" : "border-blue-500/30"
              }`}>
                <div>
                  <h3 className={`text-2xl font-bold ${
                    darkMode ? "text-cyan-400" : "text-blue-600"
                  }`}>
                    🚨 Emergency Assistance
                  </h3>
                  {emergencyType && (
                    <p className={`text-sm mt-1 ${
                      darkMode ? "text-cyan-300" : "text-blue-500"
                    }`}>
                      {emergencyType} Selected
                    </p>
                  )}
                </div>
                <motion.button 
                  whileHover={{ scale: 1.2 }}
                  onClick={() => setIsChatOpen(false)}
                  className={`text-xl font-bold ${
                    darkMode ? "text-cyan-300 hover:text-cyan-200" : "text-blue-600 hover:text-blue-800"
                  }`}
                >
                  ✕
                </motion.button>
              </div>
              
              <div className={`h-80 overflow-y-auto space-y-4 p-4 rounded-2xl mb-6 ${
                darkMode ? "bg-gray-700/50" : "bg-blue-50/50"
              }`}>
                <div className={`p-4 rounded-2xl max-w-xs ${
                  darkMode ? "bg-cyan-500/20 border border-cyan-400/30" : "bg-blue-100 border border-blue-300"
                }`}>
                  <span className="font-bold">🤖 AI Dispatcher:</span> Hello! I'm here to help. What's your emergency?
                </div>
                {emergencyType && (
                  <div className={`p-4 rounded-2xl max-w-xs ml-auto ${
                    darkMode ? "bg-gray-600 border border-gray-500" : "bg-green-100 border border-green-300"
                  }`}>
                    <span className="font-bold">You:</span> {emergencyType} emergency
                  </div>
                )}
              </div>
              
              <div className="space-y-4">
                <div className="flex space-x-3">
                  <input
                    type="text"
                    placeholder="Describe your emergency..."
                    className={`flex-1 p-4 rounded-2xl border-2 focus:outline-none focus:ring-2 font-medium ${
                      darkMode 
                        ? "bg-gray-700 border-cyan-500/50 focus:ring-cyan-500/50 text-white" 
                        : "bg-white border-blue-300 focus:ring-blue-500/50 text-gray-900"
                    }`}
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-4 rounded-2xl font-bold ${
                      darkMode 
                        ? "bg-cyan-600 hover:bg-cyan-500 text-white" 
                        : "bg-blue-600 hover:bg-blue-500 text-white"
                    }`}
                  >
                    Send
                  </motion.button>
                </div>
                <p className={`text-sm text-center ${
                  darkMode ? "text-cyan-300/80" : "text-blue-600/80"
                }`}>
                  Help is on the way. Please stay on the line.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Help Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsChatOpen(true)}
        className={`fixed bottom-8 right-8 p-5 rounded-2xl shadow-2xl text-xl border-2 font-bold z-40 ${
          darkMode 
            ? "bg-cyan-600 hover:bg-cyan-500 text-white border-cyan-400 shadow-cyan-500/50" 
            : "bg-blue-600 hover:bg-blue-500 text-white border-blue-400 shadow-blue-500/50"
        }`}
      >
        💬 Emergency Help
      </motion.button>
    </div>
  );
}