import { useState } from 'react';
import { localDB } from '../lib/db';
import { BLOOD_GROUPS } from '../lib/types';
import type { BloodGroup } from '../lib/types';
import { User, Droplets, ChevronDown, MapPin, Hospital, Phone, Send, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const PostRequest = () => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    patientName: '',
    bloodGroup: '' as BloodGroup | '',
    city: '',
    hospital: '',
    contactNumber: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await localDB.postRequest({
        patientName: formData.patientName,
        bloodGroup: formData.bloodGroup as BloodGroup,
        city: formData.city.toLowerCase(),
        hospital: formData.hospital,
        contactNumber: formData.contactNumber,
        message: formData.message
      });

      toast.success('Emergency request posted successfully. Donors will see this on their dashboard.');
      navigate('/find-donors'); // Redirect back to search after posting
    } catch (error) {
      console.error(error);
      toast.error('Failed to post request');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-6 sm:p-8 md:p-12 rounded-[2.5rem] card-shadow border border-gray-100"
      >
        <div className="text-center mb-10">
          <div className="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertTriangle className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Post Emergency Request</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            If you couldn't find a donor through search, post your requirement here. 
            All registered donors will be able to see this urgent request on their dashboard.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 ml-1">Patient Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary/50" />
              <input
                type="text"
                required
                className="input-field !pl-12"
                placeholder="Patient's Full Name"
                value={formData.patientName}
                onChange={(e) => setFormData({...formData, patientName: e.target.value})}
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 ml-1">Blood Group Needed</label>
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
                className="input-field !pl-12"
                placeholder="e.g. Lucknow"
                value={formData.city}
                onChange={(e) => setFormData({...formData, city: e.target.value})}
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 ml-1">Hospital Name</label>
            <div className="relative">
              <Hospital className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary/50" />
              <input
                type="text"
                required
                className="input-field !pl-12"
                placeholder="e.g. Apollo Hospital"
                value={formData.hospital}
                onChange={(e) => setFormData({...formData, hospital: e.target.value})}
              />
            </div>
          </div>
          
          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-semibold text-gray-700 ml-1">Contact Number</label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary/50" />
              <input
                type="tel"
                required
                className="input-field !pl-12"
                placeholder="10-digit phone number"
                value={formData.contactNumber}
                onChange={(e) => setFormData({...formData, contactNumber: e.target.value})}
              />
            </div>
          </div>
          
          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-semibold text-gray-700 ml-1">Additional Message (Optional)</label>
            <div className="relative">
              <textarea
                className="input-field h-24 pt-3 px-4 resize-none"
                placeholder="Any specific instructions..."
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              />
            </div>
          </div>
          
          <div className="md:col-span-2 pt-4">
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary w-full py-4 text-lg flex items-center justify-center"
            >
              {submitting ? (
                <div className="h-6 w-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Send className="h-5 w-5 mr-2" />
                  Broadcast Request to Donors
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default PostRequest;
