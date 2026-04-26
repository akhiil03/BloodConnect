import { BLOOD_GROUPS } from './types';
import type { Donor, EmergencyRequest } from './types';
import { subHours } from 'date-fns';
import { supabase } from './supabase';

export const localDB = {
  // DONORS
  getDonors: async (): Promise<Donor[]> => {
    const { data, error } = await supabase
      .from('donors')
      .select('*')
      .order('registered_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },

  getDonorByPhone: async (phone: string): Promise<Donor | null> => {
    const { data, error } = await supabase
      .from('donors')
      .select('*')
      .eq('phone', phone)
      .single();
    if (error && error.code !== 'PGRST116') throw error; // PGRST116 is no rows returned
    return data || null;
  },

  registerDonor: async (donor: Omit<Donor, 'id' | 'registeredAt'>): Promise<Donor> => {
    const { data, error } = await supabase
      .from('donors')
      .insert([
        {
          name: donor.name,
          blood_group: donor.bloodGroup,
          city: donor.city.toLowerCase(),
          phone: donor.phone,
          available: donor.available
        }
      ])
      .select()
      .single();
    if (error) throw error;
    
    // Map back to our camelCase type
    return {
      id: data.id,
      name: data.name,
      bloodGroup: data.blood_group,
      city: data.city,
      phone: data.phone,
      available: data.available,
      registeredAt: data.registered_at
    } as Donor;
  },

  updateDonor: async (id: string, updates: Partial<Donor>): Promise<void> => {
    const dbUpdates: any = {};
    if (updates.name !== undefined) dbUpdates.name = updates.name;
    if (updates.bloodGroup !== undefined) dbUpdates.blood_group = updates.bloodGroup;
    if (updates.city !== undefined) dbUpdates.city = updates.city.toLowerCase();
    if (updates.phone !== undefined) dbUpdates.phone = updates.phone;
    if (updates.available !== undefined) dbUpdates.available = updates.available;

    const { error } = await supabase
      .from('donors')
      .update(dbUpdates)
      .eq('id', id);
    if (error) throw error;
  },

  deleteDonor: async (id: string): Promise<void> => {
    const { error } = await supabase
      .from('donors')
      .delete()
      .eq('id', id);
    if (error) throw error;
  },

  searchDonors: async (bloodGroup: string, city: string): Promise<Donor[]> => {
    const { data, error } = await supabase
      .from('donors')
      .select('*')
      .eq('blood_group', bloodGroup)
      .eq('city', city.toLowerCase())
      .eq('available', true)
      .order('registered_at', { ascending: false });
    
    if (error) throw error;
    
    return (data || []).map(d => ({
      id: d.id,
      name: d.name,
      bloodGroup: d.blood_group,
      city: d.city,
      phone: d.phone,
      available: d.available,
      registeredAt: d.registered_at
    })) as Donor[];
  },

  getDonorStats: async () => {
    const { data, error } = await supabase
      .from('donors')
      .select('blood_group');
    
    if (error) throw error;

    const groupCounts: Record<string, number> = {};
    BLOOD_GROUPS.forEach(bg => groupCounts[bg] = 0);
    
    data?.forEach(d => {
      if (groupCounts[d.blood_group] !== undefined) {
        groupCounts[d.blood_group]++;
      }
    });

    return {
      total: data?.length || 0,
      groupCounts
    };
  },

  // EMERGENCY REQUESTS
  getRequests: async (): Promise<EmergencyRequest[]> => {
    // Only get requests from last 72 hours
    const cutoffDate = subHours(new Date(), 72).toISOString();
    
    const { data, error } = await supabase
      .from('emergency_requests')
      .select('*')
      .gte('posted_at', cutoffDate)
      .order('posted_at', { ascending: false });

    if (error) throw error;

    return (data || []).map(d => ({
      id: d.id,
      patientName: d.patient_name,
      bloodGroup: d.blood_group,
      city: d.city,
      hospital: d.hospital,
      contactNumber: d.contact_number,
      message: d.message,
      postedAt: d.posted_at
    })) as EmergencyRequest[];
  },

  postRequest: async (request: Omit<EmergencyRequest, 'id' | 'postedAt'>): Promise<EmergencyRequest> => {
    const { data, error } = await supabase
      .from('emergency_requests')
      .insert([
        {
          patient_name: request.patientName,
          blood_group: request.bloodGroup,
          city: request.city.toLowerCase(),
          hospital: request.hospital,
          contact_number: request.contactNumber,
          message: request.message
        }
      ])
      .select()
      .single();

    if (error) throw error;

    return {
      id: data.id,
      patientName: data.patient_name,
      bloodGroup: data.blood_group,
      city: data.city,
      hospital: data.hospital,
      contactNumber: data.contact_number,
      message: data.message,
      postedAt: data.posted_at
    } as EmergencyRequest;
  }
};
