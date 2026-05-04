"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface User {
  name: string;
  email: string;
  phone?: string;
  role: "user" | "provider";
  verificationStatus: "unverified" | "pending" | "verified";
  location?: string;
}

export interface Order {
  id: string;
  friendId: number;
  friendName: string;
  friendAvatar: string;
  friendColor: string;
  activity: string;
  duration: string;
  total: number;
  status: "Aktif" | "Selesai" | "Dibatalkan";
  date: string;
  time: string;
  rating?: number;
}

interface AppContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  updateVerificationStatus: (status: User["verificationStatus"]) => void;
  updateLocation: (location: string) => void;
  updateUser: (updates: Partial<User>) => Promise<void>;
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (id: string, status: Order["status"]) => void;
  setOrderRating: (id: string, rating: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // Load from local storage for instant UI
    const storedUser = localStorage.getItem("temanika_user");
    if (storedUser) setUser(JSON.parse(storedUser));
    
    // Fetch latest orders from backend
    const fetchOrders = async () => {
      const email = storedUser ? JSON.parse(storedUser).email : null;
      try {
        const response = await fetch(`/api/orders${email ? `?email=${email}` : ''}`);
        const data = await response.json();
        setOrders(data);
        localStorage.setItem("temanika_orders", JSON.stringify(data));
      } catch (err) {
        console.error("Failed to fetch orders:", err);
        const storedOrders = localStorage.getItem("temanika_orders");
        if (storedOrders) setOrders(JSON.parse(storedOrders));
      }
      setIsInitialized(true);
    };

    fetchOrders();
  }, []);

  const updateUser = async (updates: Partial<User>) => {
    if (!user) return;
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem("temanika_user", JSON.stringify(updatedUser));
    
    // Sync to backend
    try {
      await fetch("/api/auth/otp", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user.email, ...updates })
      });
    } catch (error) {
      console.error("Failed to sync user updates:", error);
    }
  };

  const updateVerificationStatus = (status: User["verificationStatus"]) => {
    updateUser({ verificationStatus: status });
  };

  const updateLocation = (location: string) => {
    updateUser({ location });
  };

  const login = (userData: User) => {
    setUser(userData);
    localStorage.setItem("temanika_user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("temanika_user");
    setOrders([]);
    localStorage.removeItem("temanika_orders");
  };



  const addOrder = async (order: Order) => {
    const newOrders = [order, ...orders];
    setOrders(newOrders);
    localStorage.setItem("temanika_orders", JSON.stringify(newOrders));

    try {
      await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order),
      });
    } catch (err) {
      console.error("Failed to sync order to server:", err);
    }
  };

  const updateOrderStatus = async (id: string, status: Order["status"]) => {
    const updatedOrders = orders.map((o) =>
      o.id === id ? { ...o, status } : o
    );
    setOrders(updatedOrders as Order[]);
    localStorage.setItem("temanika_orders", JSON.stringify(updatedOrders));

    try {
      await fetch("/api/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
    } catch (err) {
      console.error("Failed to sync status to server:", err);
    }
  };

  const setOrderRating = async (id: string, rating: number) => {
    const updatedOrders = orders.map((o) =>
      o.id === id ? { ...o, rating } : o
    );
    setOrders(updatedOrders as Order[]);
    localStorage.setItem("temanika_orders", JSON.stringify(updatedOrders));

    try {
      await fetch("/api/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, rating }),
      });
    } catch (err) {
      console.error("Failed to sync rating to server:", err);
    }
  };

  if (!isInitialized) return null; // Avoid hydration mismatch

  return (
    <AppContext.Provider value={{ 
      user, login, logout, updateVerificationStatus, updateLocation, updateUser,
      orders, addOrder, updateOrderStatus, setOrderRating 
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
}
