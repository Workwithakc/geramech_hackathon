import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [vehicles, setVehicles] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [serviceHistory, setServiceHistory] = useState([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('kb_user');
    const savedVehicles = localStorage.getItem('kb_vehicles');
    const savedHistory = localStorage.getItem('kb_service_history');

    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedVehicles) setVehicles(JSON.parse(savedVehicles));
    if (savedHistory) setServiceHistory(JSON.parse(savedHistory));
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

  // Wallet & Business Model State
  const [walletState, setWalletState] = useState({
    platformBalance: 42350, // Mock initial balance
    garageBalance: 12500,   // Mock initial balance
    transactions: [],
    commissionRate: 15      // 15%
  });

  useEffect(() => {
    const savedWallet = localStorage.getItem('kb_wallet_state');
    if (savedWallet) {
      setWalletState(JSON.parse(savedWallet));
    }
  }, []);

  const processPayment = (amount, garageName, serviceName) => {
    const commission = Math.round(amount * (walletState.commissionRate / 100));
    const garageEarnings = amount - commission;

    const newTransaction = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      amount: amount,
      commission: commission,
      garageEarnings: garageEarnings,
      garage: garageName,
      service: serviceName,
      status: 'completed',
      type: 'credit'
    };

    const updatedState = {
      ...walletState,
      platformBalance: walletState.platformBalance + commission,
      garageBalance: walletState.garageBalance + garageEarnings,
      transactions: [newTransaction, ...walletState.transactions]
    };

    setWalletState(updatedState);
    localStorage.setItem('kb_wallet_state', JSON.stringify(updatedState));

    // Add notification for the wallet update
    addNotification({
      type: 'payment',
      title: 'Payment Received',
      message: `₹${amount} received. You earned ₹${garageEarnings} after commission.`
    });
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
    addNotification,
    serviceHistory,
    addServiceRecord,
    walletState,
    processPayment
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
