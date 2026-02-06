import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

// Demo data for first-time visitors
const demoVehicles = [
  {
    id: 'demo-1',
    vehicleType: 'Car',
    brand: 'Maruti Suzuki',
    model: 'Swift',
    year: '2022',
    number: 'DL01AB1234',
    fuelType: 'Petrol',
    mileage: '25000'
  },
  {
    id: 'demo-2',
    vehicleType: 'SUV',
    brand: 'Hyundai',
    model: 'Creta',
    year: '2021',
    number: 'DL02CD5678',
    fuelType: 'Diesel',
    mileage: '38000'
  }
];

const demoServiceHistory = [
  {
    id: 'service-1',
    vehicleId: 'demo-1',
    vehicle: 'Maruti Suzuki Swift',
    package: { id: 'standard', name: 'Standard Service', price: 2999 },
    date: 'Sat Jan 15 2026',
    time: '10:00 AM',
    garage: { name: 'KB Car Clinic - Central', rating: 4.8 },
    status: 'completed',
    cost: 2999,
    timestamp: '2026-01-15T10:00:00Z'
  },
  {
    id: 'service-2',
    vehicleId: 'demo-2',
    vehicle: 'Hyundai Creta',
    package: { id: 'comprehensive', name: 'Comprehensive Service', price: 4999 },
    date: 'Mon Dec 20 2025',
    time: '02:00 PM',
    garage: { name: 'AutoCare Service Center', rating: 4.6 },
    status: 'completed',
    cost: 4999,
    timestamp: '2025-12-20T14:00:00Z'
  }
];

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [vehicles, setVehicles] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [serviceHistory, setServiceHistory] = useState([]);

  // Load data from localStorage on mount, with demo data fallback
  useEffect(() => {
    const savedUser = localStorage.getItem('kb_user');
    const savedVehicles = localStorage.getItem('kb_vehicles');
    const savedHistory = localStorage.getItem('kb_service_history');

    if (savedUser) setUser(JSON.parse(savedUser));

    // If no saved vehicles, use demo data
    if (savedVehicles) {
      const parsed = JSON.parse(savedVehicles);
      setVehicles(parsed);
      if (parsed.length > 0) setSelectedVehicle(parsed[0]);
    } else {
      setVehicles(demoVehicles);
      setSelectedVehicle(demoVehicles[0]);
    }

    // If no saved service history, use demo data
    if (savedHistory) {
      setServiceHistory(JSON.parse(savedHistory));
    } else {
      setServiceHistory(demoServiceHistory);
    }

    // Add welcome notification for new visitors
    if (!savedUser) {
      setNotifications([
        {
          id: 'welcome-1',
          type: 'info',
          title: 'Welcome to KB Car Clinic! 🚗',
          message: 'Explore your dashboard and book a service today.',
          timestamp: new Date().toISOString()
        },
        {
          id: 'reminder-1',
          type: 'reminder',
          title: 'Service Reminder',
          message: 'Your Swift is due for an oil change next week.',
          timestamp: new Date().toISOString()
        }
      ]);
    }
  }, []);

  // Mock login
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('kb_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    setVehicles([]);
    setSelectedVehicle(null);
    localStorage.clear();
  };

  const addVehicle = (vehicle) => {
    const newVehicle = { ...vehicle, id: Date.now().toString() };
    const updatedVehicles = [...vehicles, newVehicle];
    setVehicles(updatedVehicles);
    localStorage.setItem('kb_vehicles', JSON.stringify(updatedVehicles));
    if (!selectedVehicle) setSelectedVehicle(newVehicle);
  };

  const addNotification = (notification) => {
    const newNotification = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      ...notification
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const addServiceRecord = (record) => {
    const newRecord = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      ...record
    };
    const updatedHistory = [newRecord, ...serviceHistory];
    setServiceHistory(updatedHistory);
    localStorage.setItem('kb_service_history', JSON.stringify(updatedHistory));
  };

  const value = {
    user,
    login,
    logout,
    vehicles,
    addVehicle,
    selectedVehicle,
    setSelectedVehicle,
    notifications,
    addNotification,
    serviceHistory,
    addServiceRecord
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
