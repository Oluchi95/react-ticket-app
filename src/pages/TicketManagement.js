import React, { useState } from 'react';
import { useTickets } from '../contexts/TicketContext';
import Toast from '../components/Toast';
import './TicketManagement.css';

const TicketManagement = () => {
  const { tickets, createTicket, updateTicket, deleteTicket } = useTickets();
  const [showForm, setShowForm] = useState(false);
  const [editingTicket, setEditingTicket] = useState(null);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'open',
    priority: 'medium'
  });
  const [errors, setErrors] = useState({});

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.status) {
      newErrors.status = 'Status is required';
    } else if (!['open', 'in_progress', 'closed'].includes(formData.status)) {
      newErrors.status = 'Invalid status value';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      if (editingTicket) {
        updateTicket(editingTicket.id, formData);
        setToast({
          message: 'Ticket updated successfully!',
          type: 'success'
        });
      } else {
        createTicket(formData);
        setToast({
          message: 'Ticket created successfully!',
          type: 'success'
        });
      }

      resetForm();
      setShowForm(false);
    } catch (error) {
      setToast({
        message: 'Operation failed. Please try again.',
        type: 'error'
      });
    }
  };

  const handleEdit = (ticket) => {
    setEditingTicket(ticket);
    setFormData({
      title: ticket.title,
      description: ticket.description || '',
      status: ticket.status,
      priority: ticket.priority || 'medium'
    });
    setShowForm(true);
  };

  const handleDelete = (ticket) => {
    if (window.confirm('Are you sure you want to delete this ticket?')) {
      deleteTicket(ticket.id);
      setToast({
        message: 'Ticket deleted successfully!',
        type: 'success'
      });
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      status: 'open',
      priority: 'medium'
    });
    setEditingTicket(null);
    setErrors({});
  };

  const handleCancel = () => {
    resetForm();
    setShowForm(false);
  };

  const getStatusDisplay = (status) => {
    const statusMap = {
      open: { label: 'Open', class: 'status-open' },
      in_progress: { label: 'In Progress', class: 'status-in_progress' },
      closed: { label: 'Closed', class: 'status-closed' }
    };
    return statusMap[status] || statusMap.open;
  };

  const getPriorityDisplay = (priority) => {
    const priorityMap = {
      low: { label: 'Low', class: 'priority-low' },
      medium: { label: 'Medium', class: 'priority-medium' },
      high: { label: 'High', class: 'priority-high' }
    };
    return priorityMap[priority] || priorityMap.medium;
  };

  return (
    <div className="ticket-management">
      <div className="container">
        <div className="ticket-header">
          <h1>Ticket Management</h1>
          <button 
            onClick={() => setShowForm(true)}
            className="btn btn-primary"
          >
            + New Ticket
          </button>
        </div>

        {showForm && (
          <div className="ticket-form-modal">
            <div className="ticket-form-card">
              <h2>{editingTicket ? 'Edit Ticket' : 'Create New Ticket'}</h2>
              
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleFormChange}
                    className={`form-input ${errors.title ? 'error' : ''}`}
                    placeholder="Enter ticket title"
                  />
                  {errors.title && <div className="form-error">{errors.title}</div>}
                </div>

                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleFormChange}
                    className="form-input"
                    rows="4"
                    placeholder="Enter ticket description"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Status *</label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleFormChange}
                      className={`form-input ${errors.status ? 'error' : ''}`}
                    >
                      <option value="open">Open</option>
                      <option value="in_progress">In Progress</option>
                      <option value="closed">Closed</option>
                    </select>
                    {errors.status && <div className="form-error">{errors.status}</div>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Priority</label>
                    <select
                      name="priority"
                      value={formData.priority}
                      onChange={handleFormChange}
                      className="form-input"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                </div>

                <div className="form-actions">
                  <button type="button" onClick={handleCancel} className="btn btn-secondary">
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {editingTicket ? 'Update Ticket' : 'Create Ticket'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="tickets-grid">
          {tickets.length === 0 ? (
            <div className="empty-state">
              <h3>No tickets found</h3>
              <p>Create your first ticket to get started!</p>
            </div>
          ) : (
            tickets.map(ticket => {
              const statusInfo = getStatusDisplay(ticket.status);
              const priorityInfo = getPriorityDisplay(ticket.priority);
              
              return (
                <div key={ticket.id} className="ticket-card">
                  <div className="ticket-header">
                    <h3>{ticket.title}</h3>
                    <div className={`status-tag ${statusInfo.class}`}>
                      {statusInfo.label}
                    </div>
                  </div>
                  
                  {ticket.description && (
                    <p className="ticket-description">{ticket.description}</p>
                  )}
                  
                  <div className="ticket-meta">
                    <div className={`priority-tag ${priorityInfo.class}`}>
                      {priorityInfo.label} Priority
                    </div>
                    <div className="ticket-date">
                      Created: {new Date(ticket.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  
                  <div className="ticket-actions">
                    <button 
                      onClick={() => handleEdit(ticket)}
                      className="btn btn-secondary btn-sm"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(ticket)}
                      className="btn btn-danger btn-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default TicketManagement;