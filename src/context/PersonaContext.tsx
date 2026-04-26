import React, { createContext, useContext, useState } from 'react';

type Persona = 'donor' | 'finder' | null;

interface PersonaContextType {
  persona: Persona;
  setPersona: (persona: Persona) => void;
  registeredPhone: string | null;
  setRegisteredPhone: (phone: string | null) => void;
}

const PersonaContext = createContext<PersonaContextType | undefined>(undefined);

export const PersonaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [persona, setPersonaState] = useState<Persona>(() => {
    const saved = localStorage.getItem('bloodconnect_persona');
    if (saved === 'donor' || saved === 'finder') return saved;
    return null;
  });

  const [registeredPhone, setRegisteredPhoneState] = useState<string | null>(() => {
    return localStorage.getItem('bloodconnect_phone');
  });

  const setPersona = (newPersona: Persona) => {
    setPersonaState(newPersona);
    if (newPersona) {
      localStorage.setItem('bloodconnect_persona', newPersona);
    } else {
      localStorage.removeItem('bloodconnect_persona');
    }
  };

  const setRegisteredPhone = (phone: string | null) => {
    setRegisteredPhoneState(phone);
    if (phone) {
      localStorage.setItem('bloodconnect_phone', phone);
    } else {
      localStorage.removeItem('bloodconnect_phone');
    }
  };

  return (
    <PersonaContext.Provider value={{ persona, setPersona, registeredPhone, setRegisteredPhone }}>
      {children}
    </PersonaContext.Provider>
  );
};

export const usePersona = () => {
  const context = useContext(PersonaContext);
  if (context === undefined) {
    throw new Error('usePersona must be used within a PersonaProvider');
  }
  return context;
};
