import { useEffect, useState } from 'react';
import { localDB } from '../lib/db';
import type { EmergencyRequest } from '../lib/types';
import { MapPin, Hospital, Phone, Clock, Plus } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const EmergencyBoard = () => {
  const [requests, setRequests] = useState<EmergencyRequest[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchRequests = async () => {
    try {
      const active = await localDB.getRequests();
      setRequests(active);
    } catch (error) {
      console.error(error);
      toast.error('Failed to load requests');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
    
    // Simulate real-time
    const interval = setInterval(fetchRequests, 3000);
    window.addEventListener('storage', fetchRequests);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', fetchRequests);
    };
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Emergency Dashboard</h1>
        <p className="text-gray-600">Urgent blood requirements in your network from the last 72 hours.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence>
          {loading ? (
            [1, 2, 3].map(i => (
              <div key={i} className="h-64 bg-gray-100 animate-pulse rounded-3xl" />
            ))
          ) : requests.length > 0 ? (
            requests.map((request) => (
              <motion.div
                key={request.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white p-6 sm:p-8 rounded-3xl card-shadow border border-gray-100 flex flex-col h-full hover:border-primary/20 transition-all relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-6">
                   <span className="bg-red-600 text-white font-bold px-4 py-1.5 rounded-full text-sm shadow-md">
                     {request.bloodGroup}
                   </span>
                </div>

                <div className="mb-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{request.patientName}</h3>
                  <div className="flex items-center text-primary/50 text-xs font-medium">
                    <Clock className="h-3 w-3 mr-1" />
                    {formatDistanceToNow(new Date(request.postedAt), { addSuffix: true })}
                  </div>
                </div>

                <div className="space-y-4 mb-8 flex-grow">
                  <div className="flex items-center text-gray-600">
                    <MapPin className="h-4 w-4 mr-3 text-primary" />
                    <span className="text-sm capitalize font-medium">{request.city}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Hospital className="h-4 w-4 mr-3 text-primary" />
                    <span className="text-sm font-medium">{request.hospital}</span>
                  </div>
                  {request.message && (
                    <p className="text-sm text-gray-500 bg-gray-50 p-4 rounded-xl italic">
                      "{request.message}"
                    </p>
                  )}
                </div>

                <a
                  href={`tel:${request.contactNumber}`}
                  className="btn-primary flex items-center justify-center bg-gray-900 hover:bg-black"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Contact Representative
                </a>
              </motion.div>
            ))
          ) : (
            <div className="md:col-span-3 text-center py-24 bg-gray-50 rounded-[2.5rem] border-2 border-dashed border-gray-200">
               <Plus className="h-12 w-12 mx-auto mb-4 text-gray-300" />
               <h3 className="text-xl font-bold text-gray-500">No active emergency requests</h3>
               <p className="text-gray-400">Everything seems to be under control for now.</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default EmergencyBoard;
