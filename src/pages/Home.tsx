import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Heart, Shield, Users, ArrowRight, Droplets } from 'lucide-react';
import { motion } from 'framer-motion';
import { localDB } from '../lib/db';
import { BLOOD_GROUPS } from '../lib/types';
import { usePersona } from '../context/PersonaContext';

const Home = () => {
  const [stats, setStats] = useState({ total: 0, groupCounts: {} as Record<string, number> });
  const { setPersona, registeredPhone } = usePersona();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const currentStats = await localDB.getDonorStats();
        setStats(currentStats);
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      }
    };

    fetchStats();
    
    const interval = setInterval(fetchStats, 2000);
    window.addEventListener('storage', fetchStats);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', fetchStats);
    };
  }, []);

  const handlePersonaSelect = (persona: 'finder' | 'donor', path: string) => {
    setPersona(persona);
    if (persona === 'donor' && registeredPhone) {
      navigate('/dashboard');
    } else {
      navigate(path);
    }
  };

  return (
    <div className="flex flex-col">
      {/* Unified Hero Section */}
      <section className="relative overflow-hidden bg-white pt-20 pb-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full opacity-[0.03] pointer-events-none">
           <div className="absolute top-20 right-0 w-96 h-96 bg-primary rounded-full blur-[100px]" />
           <div className="absolute bottom-20 left-0 w-96 h-96 bg-primary rounded-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-8"
            >
              <Heart className="h-4 w-4 mr-2" fill="currentColor" />
              <span>Hyperlocal Emergency Network</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-gray-900 mb-8 leading-[1.1]"
            >
              Find Blood Donors in Your City — <span className="text-primary italic">Instantly</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl text-gray-600 mb-12 leading-relaxed"
            >
              Connecting lives when every second counts. Choose your path to get started.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <button 
                onClick={() => handlePersonaSelect('finder', '/find-donors')}
                className="btn-primary w-full sm:w-auto flex items-center justify-center py-4 px-8 text-lg"
              >
                <Search className="h-5 w-5 mr-2" />
                I Need Blood
              </button>
              <button 
                onClick={() => handlePersonaSelect('donor', '/register')}
                className="btn-outline w-full sm:w-auto flex items-center justify-center py-4 px-8 text-lg bg-white"
              >
                I'm a Donor
                <ArrowRight className="h-5 w-5 ml-2" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
             <div className="bg-white p-8 rounded-3xl card-shadow border border-gray-100 text-center">
                <div className="bg-primary/10 w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-6">
                   <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-4xl font-bold text-gray-900 mb-2">{stats.total.toLocaleString()}+</h3>
                <p className="text-gray-500 font-medium uppercase tracking-wider text-sm">Registered Donors</p>
             </div>
             <div className="bg-white p-8 rounded-3xl card-shadow border border-gray-100 text-center">
                <div className="bg-blue-50 w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-6">
                   <Shield className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-4xl font-bold text-gray-900 mb-2">100%</h3>
                <p className="text-gray-500 font-medium uppercase tracking-wider text-sm">Verified Privacy</p>
             </div>
             <div className="bg-white p-8 rounded-3xl card-shadow border border-gray-100 text-center">
                <div className="bg-green-50 w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-6">
                   <Heart className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="text-4xl font-bold text-gray-900 mb-2">Live</h3>
                <p className="text-gray-500 font-medium uppercase tracking-wider text-sm">24/7 Availability</p>
             </div>
          </div>

          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Availability by Blood Group</h2>
            <p className="text-gray-600">Real-time distribution of donors across our network</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {BLOOD_GROUPS.map((group) => (
              <motion.div
                key={group}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-2xl border border-gray-100 text-center card-shadow hover:border-primary/30 transition-all"
              >
                <div className="flex flex-col items-center">
                  <span className="text-xl font-bold text-gray-900 mb-2">
                    {group}
                  </span>
                  <div className="bg-primary/5 p-2 rounded-lg mb-3">
                    <Droplets className="h-6 w-6 text-primary" fill="currentColor" />
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-900">{stats.groupCounts[group] || 0}</div>
                <div className="text-xs text-gray-500 font-medium uppercase">Donors</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Info Section */}
      <section className="py-24 bg-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-12">How it works</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
               {[
                 { step: '01', title: 'Find', desc: 'Search for donors in your city' },
                 { step: '02', title: 'Connect', desc: 'Call them directly from the app' },
                 { step: '03', title: 'Request', desc: 'Post on the board if no one is found' },
                 { step: '04', title: 'Save', desc: 'Coordinate and save a precious life' }
               ].map((item) => (
                 <div key={item.step} className="relative">
                   <div className="text-7xl font-black text-gray-50 mb-[-30px] select-none">{item.step}</div>
                   <div className="relative z-10">
                     <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                     <p className="text-gray-500">{item.desc}</p>
                   </div>
                 </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
};

export default Home;
