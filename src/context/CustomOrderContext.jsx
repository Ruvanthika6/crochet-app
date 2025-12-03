import React, { createContext, useState, useContext, useEffect } from 'react';

const CustomOrderContext = createContext();

export const useCustomOrders = () => {
  const context = useContext(CustomOrderContext);
  if (!context) {
    throw new Error('useCustomOrders must be used within a CustomOrderProvider');
  }
  return context;
};

export const CustomOrderProvider = ({ children }) => {
  const [orders, setOrders] = useState(() => {
    const stored = localStorage.getItem('crochet_custom_orders');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('crochet_custom_orders', JSON.stringify(orders));
  }, [orders]);

  const createCustomOrder = (orderData) => {
    const newOrder = {
      id: Date.now(),
      ...orderData,
      status: 'pending', // pending, quoted, confirmed, completed, cancelled
      createdAt: new Date().toISOString(),
      quotedPrice: null,
      quotedAt: null
    };

    console.log('Creating custom order:', newOrder);
    console.log('Current orders before update:', orders);
    
    const updatedOrders = [...orders, newOrder];
    setOrders(updatedOrders);
    
    // Force immediate localStorage update
    localStorage.setItem('crochet_custom_orders', JSON.stringify(updatedOrders));
    
    console.log('Orders after update:', updatedOrders);
    console.log('LocalStorage value:', localStorage.getItem('crochet_custom_orders'));
    
    return newOrder;
  };

  const updateOrderStatus = (orderId, status, additionalData = {}) => {
    setOrders(orders.map(order =>
      order.id === orderId
        ? { ...order, status, ...additionalData }
        : order
    ));
  };

  const sendQuote = (orderId, price) => {
    const updatedOrders = orders.map(order =>
      order.id === orderId
        ? {
            ...order,
            status: 'quoted',
            quotedPrice: price,
            quotedAt: new Date().toISOString()
          }
        : order
    );
    
    setOrders(updatedOrders);
    localStorage.setItem('crochet_custom_orders', JSON.stringify(updatedOrders));
  };

  const confirmOrder = (orderId) => {
    setOrders(orders.map(order =>
      order.id === orderId
        ? { ...order, status: 'confirmed', confirmedAt: new Date().toISOString() }
        : order
    ));
  };

  const markAsCompleted = (orderId) => {
    setOrders(orders.map(order =>
      order.id === orderId
        ? { ...order, status: 'completed', completedAt: new Date().toISOString() }
        : order
    ));
  };

  const markAsCancelled = (orderId) => {
    setOrders(orders.map(order =>
      order.id === orderId
        ? { ...order, status: 'cancelled', cancelledAt: new Date().toISOString() }
        : order
    ));
  };

  const getOrdersByUser = (userId) => {
    return orders.filter(order => order.userId === userId);
  };

  const value = {
    orders,
    createCustomOrder,
    updateOrderStatus,
    sendQuote,
    confirmOrder,
    markAsCompleted,
    markAsCancelled,
    getOrdersByUser
  };

  return (
    <CustomOrderContext.Provider value={value}>
      {children}
    </CustomOrderContext.Provider>
  );
};

export default CustomOrderContext;
