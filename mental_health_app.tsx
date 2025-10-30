import React, { useState } from 'react';
import { Heart, Calendar, AlertCircle, User, MessageCircle, BookOpen, Activity, Pill, Phone, Bot, BarChart3, PieChart, TrendingUp, Moon, Sun, Info, Settings, LogOut } from 'lucide-react';

export default function MentalHealthApp() {
  const [selectedMood, setSelectedMood] = useState(null);
  const [currentPage, setCurrentPage] = useState('home'); // home, profile, sos, history
  const [isDarkMode, setIsDarkMode] = useState(false);

  const moods = [
    { emoji: '😊', label: 'Happy', color: 'bg-pink-400' },
    { emoji: '😌', label: 'Calm', color: 'bg-purple-400' },
    { emoji: '😔', label: 'Sad', color: 'bg-blue-400' },
    { emoji: '😰', label: 'Anxious', color: 'bg-orange-400' },
    { emoji: '😴', label: 'Tired', color: 'bg-indigo-400' }
  ];

  const reminders = [
    { icon: Activity, title: 'Meditation', time: '10:00 AM', color: 'bg-purple-100 text-purple-600' },
    { icon: BookOpen, title: 'Journaling', time: '2:00 PM', color: 'bg-blue-100 text-blue-600' },
    { icon: Heart, title: 'Exercise', time: '6:00 PM', color: 'bg-pink-100 text-pink-600' },
    { icon: Pill, title: 'Medication', time: '9:00 PM', color: 'bg-green-100 text-green-600' }
  ];

  // Profile/Settings Page
  if (currentPage === 'profile') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-50 to-pink-100 p-6">
        <div className="max-w-md mx-auto bg-white rounded-3xl shadow-2xl p-6 min-h-screen">
          <div className="flex items-center justify-between mb-8">
            <button onClick={() => setCurrentPage('home')} className="text-gray-600 text-2xl">←</button>
            <h2 className="text-xl font-bold text-gray-800">Profile & Settings</h2>
            <div className="w-8"></div>
          </div>
          
          {/* Profile Section */}
          <div className="text-center mb-8">
            <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full mx-auto mb-4 flex items-center justify-center">
              <User className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-1">Sarina</h3>
            <p className="text-gray-500">sarina@example.com</p>
            <p className="text-sm text-gray-400 mt-1">Member since Oct 2024</p>
            <button className="mt-4 bg-purple-100 text-purple-600 px-6 py-2 rounded-full text-sm font-semibold hover:bg-purple-200 transition-all">
              Edit Profile
            </button>
          </div>

          {/* User Profile */}
          <div className="mb-6">
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-5 rounded-2xl cursor-pointer hover:shadow-md transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-200 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-800">User Profile</h4>
                  <p className="text-sm text-gray-600">Manage your personal information</p>
                </div>
                <span className="text-gray-400">→</span>
              </div>
            </div>
          </div>

          {/* Theme Toggle */}
          <div className="mb-6">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-5 rounded-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center">
                    {isDarkMode ? <Moon className="w-6 h-6 text-blue-600" /> : <Sun className="w-6 h-6 text-blue-600" />}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Theme</h4>
                    <p className="text-sm text-gray-600">{isDarkMode ? 'Dark Mode' : 'Light Mode'}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className={`w-14 h-8 rounded-full transition-all ${isDarkMode ? 'bg-purple-600' : 'bg-gray-300'} relative`}
                >
                  <div className={`w-6 h-6 bg-white rounded-full absolute top-1 transition-all ${isDarkMode ? 'right-1' : 'left-1'}`}></div>
                </button>
              </div>
            </div>
          </div>

          {/* Settings */}
          <div className="mb-6">
            <div className="bg-gradient-to-r from-green-50 to-blue-50 p-5 rounded-2xl cursor-pointer hover:shadow-md transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-200 rounded-full flex items-center justify-center">
                  <Settings className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-800">Settings</h4>
                  <p className="text-sm text-gray-600">Notifications, privacy & security</p>
                </div>
                <span className="text-gray-400">→</span>
              </div>
            </div>
          </div>

          {/* About Us */}
          <div className="mb-6">
            <div className="bg-gradient-to-r from-orange-50 to-pink-50 p-5 rounded-2xl cursor-pointer hover:shadow-md transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-200 rounded-full flex items-center justify-center">
                  <Info className="w-6 h-6 text-orange-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-800">About Us</h4>
                  <p className="text-sm text-gray-600">Learn more about our mission</p>
                </div>
                <span className="text-gray-400">→</span>
              </div>
            </div>
          </div>

          {/* Logout */}
          <button className="w-full bg-red-50 text-red-600 p-4 rounded-2xl font-semibold flex items-center justify-center gap-2 hover:bg-red-100 transition-all">
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </div>
    );
  }

  // Get Help / SOS Page
  if (currentPage === 'sos') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-100 via-orange-50 to-yellow-100 p-6">
        <div className="max-w-md mx-auto bg-white rounded-3xl shadow-2xl p-6 min-h-screen">
          <div className="flex items-center justify-between mb-8">
            <button onClick={() => setCurrentPage('home')} className="text-gray-600 text-2xl">←</button>
            <h2 className="text-xl font-bold text-red-600">Get Help</h2>
            <div className="w-8"></div>
          </div>

          <div className="text-center mb-8">
            <div className="w-32 h-32 bg-gradient-to-br from-red-400 to-orange-400 rounded-full mx-auto mb-6 flex items-center justify-center">
              <AlertCircle className="w-16 h-16 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">You're Not Alone</h3>
            <p className="text-gray-600">Choose how you'd like to get support right now</p>
          </div>

          {/* Talk to Therapist Bot */}
          <div className="mb-6">
            <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white p-6 rounded-2xl transition-all transform hover:scale-105 shadow-lg">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <Bot className="w-8 h-8 text-white" />
                </div>
                <div className="text-left flex-1">
                  <h4 className="text-xl font-bold mb-1">Talk to AI Therapist</h4>
                  <p className="text-sm opacity-90">Get immediate support and guidance</p>
                </div>
                <MessageCircle className="w-6 h-6" />
              </div>
            </button>
          </div>

          {/* Emergency Helpline */}
          <div className="mb-8">
            <a href="tel:988" className="block w-full bg-red-500 hover:bg-red-600 text-white p-6 rounded-2xl transition-all transform hover:scale-105 shadow-lg">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center animate-pulse">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <div className="text-left flex-1">
                  <h4 className="text-xl font-bold mb-1">Call SOS Helpline</h4>
                  <p className="text-sm opacity-90">988 - Available 24/7</p>
                </div>
                <span className="text-2xl">→</span>
              </div>
            </a>
          </div>

          {/* Additional Resources */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl mb-6">
            <h4 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Heart className="w-5 h-5 text-red-500" />
              Other Support Options
            </h4>
            <div className="space-y-3 text-sm">
              <div className="bg-white p-3 rounded-xl flex justify-between items-center">
                <span className="text-gray-700">Crisis Text Line</span>
                <span className="font-mono text-blue-600 font-semibold">Text HOME to 741741</span>
              </div>
              <div className="bg-white p-3 rounded-xl flex justify-between items-center">
                <span className="text-gray-700">SAMHSA Hotline</span>
                <a href="tel:1-800-662-4357" className="font-mono text-blue-600 font-semibold">1-800-662-HELP</a>
              </div>
            </div>
          </div>

          {/* Self-Care Tips */}
          <div className="bg-purple-50 p-5 rounded-2xl">
            <h4 className="font-semibold text-purple-900 mb-3">Immediate Self-Care</h4>
            <ul className="text-sm text-purple-800 space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-purple-500 mt-1">•</span>
                <span>Take 5 deep breaths slowly</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500 mt-1">•</span>
                <span>Splash cold water on your face</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500 mt-1">•</span>
                <span>Call a trusted friend or family member</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500 mt-1">•</span>
                <span>Go to your nearest emergency room if needed</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // Mood History Page
  if (currentPage === 'history') {
    const moodData = [
      { mood: 'Happy', count: 8, color: '#ec4899', emoji: '😊' },
      { mood: 'Calm', count: 6, color: '#a855f7', emoji: '😌' },
      { mood: 'Sad', count: 4, color: '#3b82f6', emoji: '😔' },
      { mood: 'Anxious', count: 4, color: '#f97316', emoji: '😰' },
      { mood: 'Tired', count: 2, color: '#6366f1', emoji: '😴' }
    ];

    const weekData = [
      { day: 'Mon', happy: 3, calm: 2, sad: 1, anxious: 1, tired: 0 },
      { day: 'Tue', happy: 2, calm: 3, sad: 0, anxious: 1, tired: 1 },
      { day: 'Wed', happy: 1, calm: 2, sad: 2, anxious: 1, tired: 1 },
      { day: 'Thu', happy: 2, calm: 1, sad: 1, anxious: 1, tired: 2 },
      { day: 'Fri', happy: 4, calm: 2, sad: 0, anxious: 0, tired: 1 },
      { day: 'Sat', happy: 3, calm: 3, sad: 1, anxious: 1, tired: 0 },
      { day: 'Sun', happy: 2, calm: 2, sad: 2, anxious: 1, tired: 1 }
    ];

    const total = moodData.reduce((sum, item) => sum + item.count, 0);

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-50 to-pink-100 p-6">
        <div className="max-w-md mx-auto bg-white rounded-3xl shadow-2xl p-6 min-h-screen">
          <div className="flex items-center justify-between mb-8">
            <button onClick={() => setCurrentPage('home')} className="text-gray-600 text-2xl">←</button>
            <h2 className="text-xl font-bold text-gray-800">Mood History</h2>
            <div className="w-8"></div>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            <div className="bg-gradient-to-br from-pink-100 to-pink-50 p-4 rounded-2xl text-center">
              <div className="text-2xl font-bold text-pink-600">{total}</div>
              <div className="text-xs text-gray-600 mt-1">Total Entries</div>
            </div>
            <div className="bg-gradient-to-br from-purple-100 to-purple-50 p-4 rounded-2xl text-center">
              <div className="text-2xl font-bold text-purple-600">7</div>
              <div className="text-xs text-gray-600 mt-1">Day Streak</div>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-blue-50 p-4 rounded-2xl text-center">
              <div className="text-2xl font-bold text-blue-600">😊</div>
              <div className="text-xs text-gray-600 mt-1">Most Common</div>
            </div>
          </div>

          {/* Mood Distribution - Pie Chart Representation */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <PieChart className="w-5 h-5 text-purple-600" />
              <h3 className="text-lg font-semibold text-gray-800">Mood Distribution</h3>
            </div>
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-2xl">
              {/* Visual Pie Chart */}
              <div className="flex items-center justify-center mb-6">
                <div className="relative w-48 h-48">
                  <svg viewBox="0 0 100 100" className="transform -rotate-90">
                    {moodData.reduce((acc, item, idx) => {
                      const percentage = (item.count / total) * 100;
                      const prevPercentage = moodData.slice(0, idx).reduce((sum, i) => sum + (i.count / total) * 100, 0);
                      const circumference = 2 * Math.PI * 40;
                      const offset = circumference - (percentage / 100) * circumference;
                      const rotation = (prevPercentage / 100) * 360;
                      
                      acc.push(
                        <circle
                          key={idx}
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke={item.color}
                          strokeWidth="20"
                          strokeDasharray={`${circumference}`}
                          strokeDashoffset={offset}
                          style={{ transform: `rotate(${rotation}deg)`, transformOrigin: '50% 50%' }}
                        />
                      );
                      return acc;
                    }, [])}
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-3xl">😊</div>
                      <div className="text-xs text-gray-600 mt-1">This Month</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Legend */}
              <div className="space-y-2">
                {moodData.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-white p-3 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span className="text-2xl">{item.emoji}</span>
                      <span className="font-medium text-gray-700">{item.mood}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-gray-800">{item.count}</div>
                      <div className="text-xs text-gray-500">{Math.round((item.count / total) * 100)}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Weekly Trend - Histogram */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-semibold text-gray-800">Weekly Trend</h3>
            </div>
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl">
              <div className="flex items-end justify-between gap-2 h-48 mb-4">
                {weekData.map((day, idx) => {
                  const totalMoods = day.happy + day.calm + day.sad + day.anxious + day.tired;
                  const maxHeight = 7;
                  const heightPercent = (totalMoods / maxHeight) * 100;
                  
                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                      <div className="w-full bg-gradient-to-t from-pink-400 to-purple-400 rounded-t-lg hover:opacity-80 transition-all cursor-pointer" 
                           style={{ height: `${heightPercent}%`, minHeight: '20px' }}>
                      </div>
                      <div className="text-xs font-medium text-gray-600 mt-2">{day.day}</div>
                    </div>
                  );
                })}
              </div>
              <div className="text-center text-sm text-gray-600">
                Average: <span className="font-semibold text-purple-600">3.4</span> check-ins per day
              </div>
            </div>
          </div>

          {/* Insights */}
          <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-2xl">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-green-600" />
              <h3 className="text-lg font-semibold text-gray-800">Insights</h3>
            </div>
            <div className="space-y-3 text-sm text-gray-700">
              <div className="bg-white p-3 rounded-xl">
                📈 Your mood has been improving! You had more happy days this week.
              </div>
              <div className="bg-white p-3 rounded-xl">
                🌟 You've been consistent with tracking for 7 days straight. Keep it up!
              </div>
              <div className="bg-white p-3 rounded-xl">
                💡 Fridays seem to be your best days. Plan more enjoyable activities then!
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Home Page
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-50 to-pink-100 p-6">
      <div className="max-w-md mx-auto bg-white rounded-3xl shadow-2xl p-6 min-h-screen relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => setCurrentPage('profile')} className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center hover:scale-110 transition-transform">
            <User className="w-6 h-6 text-white" />
          </button>
          <h1 className="text-xl font-bold text-gray-800">Welcome back, <span className="text-purple-600">Sarina!</span></h1>
          <div className="w-12"></div>
        </div>

        {/* Mood Check */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">How are you feeling today?</h2>
          <div className="flex justify-between gap-2 mb-4">
            {moods.map((mood, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedMood(mood.label)}
                className={`flex-1 ${mood.color} rounded-2xl p-4 flex flex-col items-center justify-center transition-all transform hover:scale-105 ${
                  selectedMood === mood.label ? 'ring-4 ring-purple-400 scale-105' : ''
                }`}
              >
                <span className="text-3xl mb-1">{mood.emoji}</span>
                <span className="text-xs text-white font-medium">{mood.label}</span>
              </button>
            ))}
          </div>
          {selectedMood && (
            <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all">
              <MessageCircle className="w-5 h-5" />
              Tell me more - Chat with AI Therapist
            </button>
          )}
        </div>

        {/* Today's Reminders */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Today's Reminders</h2>
          <div className="grid grid-cols-2 gap-3">
            {reminders.map((reminder, idx) => {
              const Icon = reminder.icon;
              return (
                <div key={idx} className={`${reminder.color} rounded-2xl p-4 hover:shadow-md transition-all cursor-pointer`}>
                  <Icon className="w-8 h-8 mb-2" />
                  <h3 className="font-semibold mb-1">{reminder.title}</h3>
                  <p className="text-xs opacity-80">{reminder.time}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mood Tracker */}
        <div className="mb-6">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-800">Mood Tracker</h2>
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
            <p className="text-sm text-gray-600 mb-4">View your emotional journey over time</p>
            <div className="grid grid-cols-7 gap-2 mb-3">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => (
                <div key={idx} className="text-center text-xs font-medium text-gray-500">{day}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {[...Array(30)].map((_, idx) => {
                const moodEmojis = ['😊', '😌', '😔', '😰', '😴'];
                const randomMood = moodEmojis[Math.floor(Math.random() * moodEmojis.length)];
                return (
                  <div 
                    key={idx} 
                    className={`aspect-square rounded-lg ${
                      idx < 23 ? 'bg-purple-200' : idx === 23 ? 'bg-purple-500' : 'bg-gray-100'
                    } hover:scale-110 transition-transform cursor-pointer flex items-center justify-center text-lg`}
                  >
                    {idx < 24 ? randomMood : ''}
                  </div>
                );
              })}
            </div>
            <button 
              onClick={() => setCurrentPage('history')}
              className="mt-4 w-full bg-white text-purple-600 py-2 rounded-lg font-semibold text-sm hover:shadow-md transition-all"
            >
              View Full History
            </button>
          </div>
        </div>

        {/* Motivational Quote */}
        <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl p-6 text-center mb-6">
          <p className="text-gray-700 italic mb-2">"It's okay not to be okay"</p>
          <p className="text-sm text-gray-500">Take one day at a time 💜</p>
        </div>

        {/* Get Help / SOS Button */}
        <button 
          onClick={() => setCurrentPage('sos')}
          className="w-full bg-red-500 hover:bg-red-600 text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-all mb-4"
        >
          <AlertCircle className="w-7 h-7" />
          Get Help
        </button>
      </div>
    </div>
  );
}