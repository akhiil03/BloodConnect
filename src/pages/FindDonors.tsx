import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Phone, MessageSquare, AlertCircle, Droplets, ChevronDown, Users } from 'lucide-react';
import { localDB } from '../lib/db';
import { BLOOD_GROUPS } from '../lib/types';
import type { Donor } from '../lib/types';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const FindDonors = () => {
  const [bloodGroup, setBloodGroup] = useState('');
  const [city, setCity] = useState('');
  const [donors, setDonors] = useState<Donor[]>([]);
  const [initialDonors, setInitialDonors] = useState<Donor[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const fetchInitial = async () => {
      try {
        const allDonors = await localDB.getDonors();
        const available = allDonors.filter(d => d.available).slice(0, 6);
        setInitialDonors(available);
      } catch (e) {
        console.error(e);
      }
    };
    fetchInitial();
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bloodGroup || !city) {
      toast.error('Please select blood group and enter city');
      return;
    }

    setLoading(true);
    setSearched(true);
    
    try {
      const results = await localDB.searchDonors(bloodGroup, city);
      setDonors(results);
    } catch (error) {
      console.error(error);
      toast.error('Failed to fetch donors');
    } finally {
      setLoading(false);
    }
  };

  const displayDonors = searched ? donors : initialDonors;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Find Available Donors</h1>
        <p className="text-gray-600">Search for registered blood donors in your immediate vicinity.</p>
      </div>

      {/* Search Form */}
      <div className="bg-white p-6 rounded-3xl card-shadow border border-gray-100 max-w-4xl mx-auto mb-16">
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 ml-1">Blood Group</label>
            <div className="relative">
              <Droplets className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary/50" />
              <select
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                className="input-field !pl-12 appearance-none"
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
                placeholder="e.g. Lucknow"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="input-field !pl-12"
              />
            </div>
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center disabled:opacity-50"
            >
              {loading ? (
                <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Search className="h-5 w-5 mr-2" />
                  Search Donors
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Header for Results */}
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center">
          {searched ? (
            <>
              <Search className="h-6 w-6 mr-2 text-primary" />
              Search Results
            </>
          ) : (
            <>
              <Users className="h-6 w-6 mr-2 text-primary" />
              Recently Joined Donors
            </>
          )}
        </h2>
        {searched && (
          <button 
            onClick={() => { setSearched(false); setBloodGroup(''); setCity(''); }}
            className="text-sm font-semibold text-primary hover:underline"
          >
            Clear Search
          </button>
        )}
      </div>

      {/* Results */}
      <div className="space-y-6">
        <AnimatePresence mode="wait">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-48 bg-gray-100 animate-pulse rounded-3xl" />
              ))}
            </div>
          ) : displayDonors.length > 0 ? (
            <motion.div
              key={searched ? 'searched' : 'initial'}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {displayDonors.map((donor) => (
                <motion.div
                  key={donor.id}
                  whileHover={{ y: -5 }}
                  className="bg-white p-6 rounded-3xl card-shadow border border-gray-100 relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 p-4">
                    <div className="bg-primary/10 text-primary font-bold px-3 py-1 rounded-full text-sm">
                      {donor.bloodGroup}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                    {donor.name}
                  </h3>
                  
                  <div className="flex items-center text-gray-500 mb-6">
                    <MapPin className="h-4 w-4 mr-1 text-primary/60" />
                    <span className="text-sm capitalize">{donor.city}</span>
                  </div>

                  <a
                    href={`tel:${donor.phone}`}
                    className="btn-primary w-full flex items-center justify-center bg-green-600 hover:bg-green-700 shadow-green-600/20"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Call Now
                  </a>
                </motion.div>
              ))}
            </motion.div>
          ) : searched && !loading ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16 bg-white rounded-3xl border border-gray-100 card-shadow"
            >
              <div className="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertCircle className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No Donors Found</h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                We couldn't find any available donors in {city} for {bloodGroup}. 
                You can post an emergency request on our board.
              </p>
              <Link to="/post-request" className="btn-outline inline-flex items-center">
                <MessageSquare className="h-5 w-5 mr-2" />
                Post Emergency Request
              </Link>
            </motion.div>
          ) : (
            <div className="text-center py-20 opacity-50 bg-gray-50 rounded-[2.5rem] border-2 border-dashed border-gray-200">
               <Users className="h-16 w-16 mx-auto mb-4 text-gray-300" />
               <p className="text-gray-500 font-medium text-lg">No donors registered yet in the system.</p>
               <Link to="/register" className="text-primary font-bold hover:underline">Be the first to register!</Link>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default FindDonors;
