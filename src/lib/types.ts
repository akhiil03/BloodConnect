export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'] as const;
export type BloodGroup = typeof BLOOD_GROUPS[number];

export type Donor = {
  id: string;
  name: string;
  bloodGroup: BloodGroup;
  city: string;
  phone: string;
  available: boolean;
  registeredAt: string;
};

export type EmergencyRequest = {
  id: string;
  patientName: string;
  bloodGroup: BloodGroup;
  city: string;
  hospital: string;
  contactNumber: string;
  message?: string;
  postedAt: string;
};
