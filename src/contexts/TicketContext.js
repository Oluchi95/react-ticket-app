import React, { createContext, useState, useContext, useEffect } from 'react';

const TicketContext = createContext();

export const useTickets = () => {
  const context = useContext(TicketContext);
  if (!context) {
    throw new Error('useTickets must be used within a TicketProvider');
  }
  return context;
};

export const TicketProvider = ({ children }) => {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    // Load tickets from localStorage on component mount
    const savedTickets = localStorage.getItem('ticketapp_tickets');
    if (savedTickets) {
      setTickets(JSON.parse(savedTickets));
    } else {
      // Initialize with sample data
      const sampleTickets = [
        {
          id: 1,
          title: 'Website loading slowly',
          description: 'Homepage takes more than 5 seconds to load',
          status: 'open',
          priority: 'high',
          createdAt: new Date().toISOString()
        },
        {
          id: 2,
          title: 'Mobile responsive issues',
          description: 'Layout breaks on mobile devices',
          status: 'in_progress',
          priority: 'medium',
          createdAt: new Date(Date.now() - 86400000).toISOString()
        },
        {
          id: 3,
          title: 'Contact form not working',
          description: 'Form submissions are not being received',
          status: 'closed',
          priority: 'high',
          createdAt: new Date(Date.now() - 172800000).toISOString()
        }
      ];
      setTickets(sampleTickets);
      localStorage.setItem('ticketapp_tickets', JSON.stringify(sampleTickets));
    }
  }, []);

  useEffect(() => {
    // Save tickets to localStorage whenever tickets change
    localStorage.setItem('ticketapp_tickets', JSON.stringify(tickets));
  }, [tickets]);

  const createTicket = (ticketData) => {
    const newTicket = {
      id: Date.now(),
      ...ticketData,
      createdAt: new Date().toISOString()
    };
    setTickets(prev => [newTicket, ...prev]);
    return newTicket;
  };

  const updateTicket = (id, updates) => {
    setTickets(prev => 
      prev.map(ticket => 
        ticket.id === id ? { ...ticket, ...updates } : ticket
      )
    );
  };

  const deleteTicket = (id) => {
    setTickets(prev => prev.filter(ticket => ticket.id !== id));
  };

  const getTicketStats = () => {
    const total = tickets.length;
    const open = tickets.filter(t => t.status === 'open').length;
    const inProgress = tickets.filter(t => t.status === 'in_progress').length;
    const closed = tickets.filter(t => t.status === 'closed').length;

    return { total, open, inProgress, closed };
  };

  const value = {
    tickets,
    createTicket,
    updateTicket,
    deleteTicket,
    getTicketStats
  };

  return (
    <TicketContext.Provider value={value}>
      {children}
    </TicketContext.Provider>
  );
};