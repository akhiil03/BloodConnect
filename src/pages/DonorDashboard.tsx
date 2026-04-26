import { useState, useEffect } from 'react';
import { localDB } from '../lib/db';
import type { Donor } from '../lib/types';
import { Phone, User, MapPin, Trash2, Power, AlertCircle, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { usePersona } from '../context/PersonaContext';

const DonorDashboard = () => {
  const { registeredPhone, setRegisteredPhone } = usePersona();
  const [phone, setPhone] = useState(registeredPhone || '');
  const [donor, setDonor] = useState<Donor | null>(null);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      if (registeredPhone && !donor) {
        try {
          const found = await localDB.getDonorByPhone(registeredPhone);
          if (found) {
            setDonor(found);
          } else {
            setRegisteredPhone(null);
          }
        } catch (e) {
          console.error(e);
        }
      }
    };
    checkAuth();
  }, [registeredPhone, donor, setRegisteredPhone]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;

    setLoading(true);
    try {
      const found = await localDB.getDonorByPhone(phone);
      if (!found) {
        toast.error('Donor not found with this phone number');
      } else {
        setDonor(found);
        setRegisteredPhone(found.phone);
        toast.success(`Welcome back, ${found.name}!`);
      }
    } catch (error) {
      console.error(error);
      toast.error('Failed to access dashboard');
    } finally {
      setLoading(false);
    }
  };

  const toggleAvailability = async () => {
    if (!donor) return;
    setActionLoading(true);
    
    try {
      const newStatus = !donor.available;
      await localDB.updateDonor(donor.id, { available: newStatus });
      setDonor({ ...donor, available: newStatus });
      toast.success(newStatus ? 'You are now marked as AVAILABLE' : 'You are now marked as UNAVAILABLE');
    } catch (error) {
      console.error(error);
      toast.error('Failed to update status');
    } finally {
      setActionLoading(false);
    }
  };

  const deleteRegistration = async () => {
    if (!donor) return;
    if (!window.confirm('Are you sure you want to delete your donor registration? This action cannot be undone.')) return;

    setActionLoading(true);
    try {
      await localDB.deleteDonor(donor.id);
      toast.success('Your registration has been removed');
      setDonor(null);
      setPhone('');
      setRegisteredPhone(null);
    } catch (error) {
      console.error(error);
      toast.error('Failed to delete registration');
    } finally {
      setActionLoading(false);
    }
  };

  const handleLogout = () => {
    setDonor(null);
    setRegisteredPhone(null);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <AnimatePresence mode="wait">
        {!donor ? (
          <motion.div
            key="login"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white p-6 sm:p-10 rounded-[2.5rem] card-shadow border border-gray-100 text-center"
          >
            <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <User className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Donor Dashboard</h1>
            <p className="text-gray-500 mb-10">Enter your registered phone number to manage your profile.</p>
            
            <form onSubmit={handleLogin} className="max-w-md mx-auto space-y-4">
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary/50" />
                <input
                  type="tel"
                  required
                  placeholder="Enter phone number"
                  className="input-field !pl-12"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-4 text-lg flex items-center justify-center"
              >
                {loading ? (
                  <div className="h-6 w-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  'Access Profile'
                )}
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="space-y-8"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-6 sm:p-8 rounded-3xl card-shadow border border-gray-100 gap-4 sm:gap-0">
               <div className="flex items-center space-x-4 sm:space-x-6 w-full">
                 <div className="bg-red-50 p-3 sm:p-4 rounded-2xl flex-shrink-0">
                    <span className="text-2xl sm:text-3xl font-black text-primary">{donor.bloodGroup}</span>
                 </div>
                 <div className="flex-grow">
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900 line-clamp-1">{donor.name}</h2>
                    <div className="flex items-center text-gray-500 text-sm mt-1 capitalize">
                      <MapPin className="h-4 w-4 mr-1" />
                      {donor.city}
                    </div>
                 </div>
                 <button 
                   onClick={handleLogout}
                   className="p-2 sm:p-3 text-primary/50 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all sm:ml-0 ml-auto"
                   title="Logout"
                 >
                   <LogOut className="h-5 w-5 sm:h-6 sm:w-6" />
                 </button>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="bg-white p-6 sm:p-8 rounded-3xl card-shadow border border-gray-100">
                  <div className="flex items-center justify-between mb-8">
                     <h3 className="text-lg font-bold">Availability Status</h3>
                     <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                       donor.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                     }`}>
                       {donor.available ? 'Online' : 'Offline'}
                     </div>
                  </div>
                  
                  <p className="text-gray-500 text-sm mb-8">
                    When active, your contact details are visible to people in need of blood in your city.
                  </p>

                  <button
                    onClick={toggleAvailability}
                    disabled={actionLoading}
                    className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center transition-all ${
                      donor.available 
                        ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
                        : 'bg-green-600 text-white hover:bg-green-700 shadow-lg shadow-green-600/20'
                    }`}
                  >
                    {actionLoading ? (
                      <div className="h-5 w-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Power className="h-5 w-5 mr-2" />
                        {donor.available ? 'Switch to Offline' : 'Switch to Available'}
                      </>
                    )}
                  </button>
               </div>

               <div className="bg-white p-6 sm:p-8 rounded-3xl card-shadow border border-gray-100 border-dashed">
                  <h3 className="text-lg font-bold text-red-600 mb-6">Danger Zone</h3>
                  <p className="text-gray-500 text-sm mb-8">
                    Delete your registration if you no longer wish to participate in the network. 
                    Your data will be permanently removed.
                  </p>
                  
                  <button
                    onClick={deleteRegistration}
                    disabled={actionLoading}
                    className="w-full py-4 rounded-2xl font-bold text-red-600 border-2 border-red-100 hover:bg-red-50 transition-all flex items-center justify-center"
                  >
                    {actionLoading ? (
                      <div className="h-5 w-5 border-2 border-red-600 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Trash2 className="h-5 w-5 mr-2" />
                        Remove Registration
                      </>
                    )}
                  </button>
               </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-[2rem] border border-blue-100 flex items-start space-x-4">
               <AlertCircle className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
               <p className="text-sm text-blue-800 leading-relaxed">
                 <strong>Tip:</strong> Keep your status as "Available" only when you are in a position to donate. 
                 People might call you in urgent situations.
               </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DonorDashboard;
