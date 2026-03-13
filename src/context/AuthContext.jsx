import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Global Guest Data State - Persistence added
  const [guests, setGuests] = useState(() => {
    const savedGuests = localStorage.getItem('hotel_guests');
    if (savedGuests) return JSON.parse(savedGuests);
    
    // Initial dummy data if storage is empty
    return [
      { id: 'PPKD-581902', name: 'Budi Santoso', phone: '+6281234567890', roomNo: '0601', roomType: 'Standard Room', checkIn: '2026-10-24', checkOut: '2026-10-26', status: 'Checked In', total: 1000000 },
      { id: 'PPKD-291883', name: 'Siti Aminah', phone: '+6289876543210', roomNo: '0812', roomType: 'Deluxe Room', checkIn: '2026-10-24', checkOut: '2026-10-27', status: 'Pending', total: 3000000 },
      { id: 'PPKD-441220', name: 'John Doe', phone: '+1-555-0192', roomNo: '1205', roomType: 'Executive Suite', checkIn: '2026-10-23', checkOut: '2026-10-28', status: 'Checked In', total: 12500000 },
      { id: 'PPKD-102938', name: 'Ahmad Rafli', phone: '+6285711223344', roomNo: '1001', roomType: 'Superior Room', checkIn: '2026-10-25', checkOut: '2026-10-26', status: 'Checked In', total: 750000 },
    ];
  });

  // Save guests to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('hotel_guests', JSON.stringify(guests));
  }, [guests]);

  // In a real app, you'd check localStorage or an API here
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (username, password) => {
    // Array of valid users
    const validUsers = [
      { username: 'admin', password: 'password', role: 'admin', name: 'Admin Utama' },
      { username: 'sisi', password: '123', role: 'receptionist', name: 'Sisi Receptionist' },
      { username: 'budi', password: 'hotel123', role: 'manager', name: 'Pak Budi' },
      { username: 'chandra faraldi', password: 'chandra08', role: 'manager', name: 'Pak chandra faraldi' }
    ];

    // Check if entered credentials match any user in our list
    const foundUser = validUsers.find(
      (u) => u.username.trim() === username.trim() && u.password === password
    );

    if (foundUser) {
      // Remove password from stored data for security
      const { password, ...userData } = foundUser;
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      return true;
    }

    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const addGuest = (newGuest) => {
    setGuests(prevGuests => [newGuest, ...prevGuests]);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user, loading, guests, addGuest }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
