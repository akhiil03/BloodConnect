import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, User, MapPin, Phone, CheckCircle2, ShieldCheck, Droplets, ChevronDown } from 'lucide-react';
import { localDB } from '../lib/db';
import { BLOOD_GROUPS } from '../lib/types';
import type { BloodGroup } from '../lib/types';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

import { usePersona } from '../context/PersonaContext';

const RegisterDonor = () => {
  const navigate = useNavigate();
  const { setRegisteredPhone } = usePersona();
  const [loading, setLoading] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(false);
  const [loginPhone, setLoginPhone] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    bloodGroup: '' as BloodGroup | '',
    city: '',
    phone: '',
    available: true
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginPhone) return;

    setLoading(true);
    try {
      const found = await localDB.getDonorByPhone(loginPhone);
      if (!found) {
        toast.error('Donor not found with this phone number');
      } else {
        setRegisteredPhone(found.phone);
        toast.success(`Welcome back, ${found.name}!`);
        navigate('/dashboard');
      }
    } catch (error) {
      console.error(error);
      toast.error('Failed to login. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.bloodGroup || !formData.city || !formData.phone) {
      toast.error('Please fill all required fields');
      return;
    }

    if (formData.phone.length < 10) {
      toast.error('Please enter a valid phone number');
      return;
    }

    setLoading(true);

    try {
      const result = await localDB.registerDonor({
        name: formData.name,
        bloodGroup: formData.bloodGroup,
        city: formData.city.toLowerCase(),
        phone: formData.phone,
        available: formData.available
      });

      setRegisteredPhone(result.phone);
      toast.success("You're now registered. You might save a life today!", {
        duration: 5000,
        icon: '❤️',
      });
      navigate('/dashboard');
    } catch (error: any) {
      console.error(error);
      if (error.code === '23505') { // Postgres unique constraint violation
        toast.error('Phone number already registered. Please login instead.');
      } else {
        const msg = error.message || error.details || 'Failed to register. Please try again.';
        toast.error(`Error: ${msg}`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Side - Info */}
        <div className="space-y-8">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6"
            >
              <Heart className="h-4 w-4 mr-2" fill="currentColor" />
              <span>Become a Hero</span>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              Your Blood Can <span className="text-primary">Save a Life</span>
            </motion.h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              Every year, thousands of lives are saved by selfless donors. 
              Join our network and be reachable when someone in your city needs it most.
            </p>
          </div>

          <div className="space-y-6">
            {[
              { icon: ShieldCheck, title: 'Private & Secure', desc: 'Your data is only used for life-saving matches.' },
              { icon: CheckCircle2, title: 'Control Availability', desc: 'Toggle your status ON or OFF anytime.' },
              { icon: Heart, title: 'Impact', desc: 'One donation can save up to three lives.' }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start space-x-4"
              >
                <div className="bg-white p-2 rounded-lg shadow-sm border border-gray-100 mt-1">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{item.title}</h4>
                  <p className="text-gray-500 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Side - Form */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-6 sm:p-8 md:p-10 rounded-[2.5rem] card-shadow border border-gray-100"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            {isLoginMode ? 'Welcome Back' : 'Donor Registration'}
          </h2>
          
          <AnimatePresence mode="wait">
            {isLoginMode ? (
              <motion.form 
                key="login-form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleLogin} 
                className="space-y-6"
              >
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 ml-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary/50" />
                    <input
                      type="tel"
                      required
                      placeholder="Enter registered number"
                      className="input-field !pl-12"
                      value={loginPhone}
                      onChange={(e) => setLoginPhone(e.target.value)}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full py-4 text-lg mt-4 flex items-center justify-center disabled:opacity-50"
                >
                  {loading ? (
                    <div className="h-6 w-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    'Login to Dashboard'
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.form 
                key="register-form"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onSubmit={handleSubmit} 
                className="space-y-6"
              >
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 ml-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary/50" />
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      className="input-field !pl-12"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700 ml-1">Blood Group</label>
                    <div className="relative">
                      <Droplets className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary/50" />
                      <select
                        required
                        className="input-field !pl-12 appearance-none"
                        value={formData.bloodGroup}
                        onChange={(e) => setFormData({...formData, bloodGroup: e.target.value as BloodGroup})}
                      >
                        <option value="">Select Group</option>
                        {BLOOD_GROUPS.map(bg => (
                          <option key={bg} value={bg}>{bg}</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700 ml-1">City</label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary/50" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Lucknow"
                        className="input-field !pl-12"
                        value={formData.city}
                        onChange={(e) => setFormData({...formData, city: e.target.value})}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 ml-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary/50" />
                    <input
                      type="tel"
                      required
                      placeholder="Enter 10-digit number"
                      className="input-field !pl-12"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <div>
                    <span className="block font-semibold text-gray-900 text-sm">Available Now</span>
                    <span className="text-xs text-gray-500">You can change this later</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFormData({...formData, available: !formData.available})}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                      formData.available ? 'bg-primary' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        formData.available ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full py-4 text-lg mt-4 flex items-center justify-center disabled:opacity-50"
                >
                  {loading ? (
                    <div className="h-6 w-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    'Register to Save Lives'
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setIsLoginMode(!isLoginMode)}
              className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
            >
              {isLoginMode 
                ? "Don't have an account? Register here" 
                : "Already registered? Login here"}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default RegisterDonor;
