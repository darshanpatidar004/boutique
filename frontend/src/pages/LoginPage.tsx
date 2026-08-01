import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Lock, Mail, Phone, ShieldCheck } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { login, register, user } = useAuth();
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  if (user) {
    navigate(user.role === 'admin' ? '/admin' : '/dashboard');
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (isRegister) {
      const success = await register(name, email, phone, password);
      if (success) navigate('/dashboard');
    } else {
      const success = await login(email, password);
      if (success) navigate(email.includes('admin') ? '/admin' : '/dashboard');
    }
    setLoading(false);
  };

  const handleDemoLogin = async (type: 'customer' | 'admin') => {
    setLoading(true);
    const demoEmail = type === 'admin' ? 'admin@classymissy.com' : 'customer@example.com';
    const demoPwd = type === 'admin' ? 'admin123' : 'customer123';

    const success = await login(demoEmail, demoPwd);
    if (success) navigate(type === 'admin' ? '/admin' : '/dashboard');
    setLoading(false);
  };

  return (
    <div className="pt-28 pb-16 min-h-screen bg-[#FFF7F5] flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl relative border border-[#D4AF37]/30 text-left">
        <div className="text-center space-y-2 mb-6">
          <div className="w-16 h-16 rounded-full border-2 border-[#D4AF37] p-0.5 mx-auto shadow-md overflow-hidden bg-black flex items-center justify-center">
            <img src="/logo.png" alt="Classy Missy Logo" className="w-full h-full object-cover rounded-full" />
          </div>
          <h1 className="font-heading text-2xl font-bold text-[#222222]">
            {isRegister ? 'Create Boutique Account' : 'Welcome Back'}
          </h1>
          <p className="text-xs text-gray-500">
            {isRegister
              ? 'Save your custom measurements, track orders & wishlist'
              : 'Sign in to access your custom requests & admin portal'}
          </p>
        </div>

        <div className="flex rounded-full bg-[#FFF7F5] p-1 border border-gray-200 mb-6">
          <button
            type="button"
            onClick={() => setIsRegister(false)}
            className={`flex-1 py-2 text-xs font-semibold uppercase tracking-wider rounded-full transition-all ${
              !isRegister ? 'bg-[#B76E79] text-white shadow-sm' : 'text-gray-600'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setIsRegister(true)}
            className={`flex-1 py-2 text-xs font-semibold uppercase tracking-wider rounded-full transition-all ${
              isRegister ? 'bg-[#B76E79] text-white shadow-sm' : 'text-gray-600'
            }`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Full Name</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79] focus:outline-none"
                />
                <User className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              </div>
            </div>
          )}

          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Email Address</label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="customer@example.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79] focus:outline-none"
              />
              <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            </div>
          </div>

          {isRegister && (
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Phone / WhatsApp</label>
              <div className="relative">
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 9876543210"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79] focus:outline-none"
                />
                <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              </div>
            </div>
          )}

          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Password</label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79] focus:outline-none"
              />
              <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#B76E79] text-white hover:bg-[#9E5964] transition-all shadow-md mt-2"
          >
            {loading ? 'Please wait...' : isRegister ? 'Create Account' : 'Login to Account'}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-gray-100 space-y-2 text-center">
          <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
            Quick One-Click Demo Logins
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleDemoLogin('customer')}
              className="px-3 py-2 rounded-xl bg-gray-100 text-gray-700 text-xs font-medium hover:bg-rose-50 hover:text-[#B76E79] transition-colors"
            >
              Demo Customer
            </button>

            <button
              type="button"
              onClick={() => handleDemoLogin('admin')}
              className="px-3 py-2 rounded-xl bg-amber-50 text-amber-900 border border-amber-200 text-xs font-medium hover:bg-amber-100 transition-colors flex items-center justify-center gap-1"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-700" />
              <span>Demo Admin</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
