'use client';
import { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function Profile() {
  const { user, login, logout } = useApp();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    company: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      // Login logic
      login({
        id: 1,
        name: formData.name || 'User',
        email: formData.email,
        company: formData.company,
        plan: 'Pro',
        joined: new Date().toISOString()
      });
    } else {
      // Signup logic
      login({
        id: 1,
        name: formData.name,
        email: formData.email,
        company: formData.company,
        plan: 'Starter',
        joined: new Date().toISOString()
      });
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (user) {
    return (
      <section id="profile" className="py-20 relative overflow-hidden min-h-screen">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl lg:text-6xl font-bold font-orbitron mb-12 text-center">
              <span className="text-gradient">USER</span> PROFILE
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Profile Card */}
              <div className="lg:col-span-2">
                <div className="glass-morphism rounded-3xl p-8 border border-[#8b5cf6]">
                  <div className="flex items-center space-x-6 mb-8">
                    <div className="w-20 h-20 bg-gradient-to-br from-[#00f3ff] to-[#8b5cf6] rounded-2xl flex items-center justify-center">
                      <span className="text-white text-2xl font-bold">{user.name.charAt(0)}</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold font-orbitron text-white">{user.name}</h3>
                      <p className="text-[#00f3ff] font-rajdhani">{user.email}</p>
                      <p className="text-gray-400 font-rajdhani">{user.company}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6 mb-8">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-[#00f3ff] font-orbitron">Pro</div>
                      <div className="text-gray-400 font-rajdhani">Current Plan</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-[#00f3ff] font-orbitron">2</div>
                      <div className="text-gray-400 font-rajdhani">Active Projects</div>
                    </div>
                  </div>

                  <button
                    onClick={logout}
                    className="w-full bg-gradient-to-r from-[#ec4899] to-[#8b5cf6] text-white py-3 rounded-xl font-bold font-rajdhani hover:scale-105 transition-transform duration-300"
                  >
                    🔓 LOGOUT
                  </button>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="space-y-6">
                <div className="glass-morphism rounded-2xl p-6 border border-gray-800">
                  <h4 className="text-lg font-bold font-orbitron text-white mb-4">Account Stats</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400 font-rajdhani">Member since</span>
                      <span className="text-white font-rajdhani">{new Date(user.joined).getFullYear()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 font-rajdhani">API Usage</span>
                      <span className="text-[#00f3ff] font-rajdhani">45%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 font-rajdhani">Storage</span>
                      <span className="text-[#00f3ff] font-rajdhani">128GB/500GB</span>
                    </div>
                  </div>
                </div>

                <div className="glass-morphism rounded-2xl p-6 border border-[#00f3ff]">
                  <h4 className="text-lg font-bold font-orbitron text-white mb-4">Quick Actions</h4>
                  <div className="space-y-3">
                    <button className="w-full text-left text-gray-300 hover:text-white font-rajdhani transition-colors">
                      📊 View Analytics
                    </button>
                    <button className="w-full text-left text-gray-300 hover:text-white font-rajdhani transition-colors">
                      ⚙️ Account Settings
                    </button>
                    <button className="w-full text-left text-gray-300 hover:text-white font-rajdhani transition-colors">
                      🛡️ Security
                    </button>
                    <button className="w-full text-left text-gray-300 hover:text-white font-rajdhani transition-colors">
                      💳 Billing
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="profile" className="py-20 relative overflow-hidden min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-md mx-auto">
          <h2 className="text-5xl lg:text-6xl font-bold font-orbitron mb-12 text-center">
            <span className="text-gradient">{isLogin ? 'LOGIN' : 'SIGN UP'}</span>
          </h2>

          <div className="glass-morphism rounded-3xl p-8 border border-[#8b5cf6]">
            {/* Toggle */}
            <div className="flex mb-6 bg-gray-800 rounded-xl p-1">
              <button
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-3 rounded-xl font-bold font-rajdhani transition-all duration-300 ${
                  isLogin 
                    ? 'bg-gradient-to-r from-[#00f3ff] to-[#8b5cf6] text-white' 
                    : 'text-gray-400'
                }`}
              >
                LOGIN
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-3 rounded-xl font-bold font-rajdhani transition-all duration-300 ${
                  !isLogin 
                    ? 'bg-gradient-to-r from-[#00f3ff] to-[#8b5cf6] text-white' 
                    : 'text-gray-400'
                }`}
              >
                SIGN UP
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {!isLogin && (
                <div>
                  <label className="block text-gray-300 mb-2 font-rajdhani">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white font-rajdhani focus:border-[#00f3ff] focus:outline-none transition-colors"
                    required={!isLogin}
                  />
                </div>
              )}

              {!isLogin && (
                <div>
                  <label className="block text-gray-300 mb-2 font-rajdhani">Company</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white font-rajdhani focus:border-[#00f3ff] focus:outline-none transition-colors"
                  />
                </div>
              )}

              <div>
                <label className="block text-gray-300 mb-2 font-rajdhani">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white font-rajdhani focus:border-[#00f3ff] focus:outline-none transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2 font-rajdhani">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white font-rajdhani focus:border-[#00f3ff] focus:outline-none transition-colors"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#00f3ff] to-[#8b5cf6] text-white py-4 rounded-xl font-bold font-rajdhani hover:scale-105 transition-transform duration-300 neon-glow"
              >
                {isLogin ? '🔐 LOGIN' : '🚀 CREATE ACCOUNT'}
              </button>
            </form>

            <div className="text-center mt-6">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-[#00f3ff] hover:text-[#8b5cf6] transition-colors font-rajdhani"
              >
                {isLogin ? "Don't have an account? Sign up" : "Already have an account? Login"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}