import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTickets } from '../contexts/TicketContext';
import './Dashboard.css';

const Dashboard = () => {
  const { currentUser, logout } = useAuth();
  const { getTicketStats } = useTickets();
  const navigate = useNavigate();

  const stats = getTicketStats();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="container">
          <div className="header-content">
            <h1>Dashboard</h1>
            <div className="header-actions">
              <span className="user-email">{currentUser?.email}</span>
              <button onClick={handleLogout} className="btn btn-secondary">
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon total">📋</div>
              <div className="stat-info">
                <h3>Total Tickets</h3>
                <p className="stat-number">{stats.total}</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon open">🔓</div>
              <div className="stat-info">
                <h3>Open Tickets</h3>
                <p className="stat-number">{stats.open}</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon progress">🔄</div>
              <div className="stat-info">
                <h3>In Progress</h3>
                <p className="stat-number">{stats.inProgress}</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon closed">✅</div>
              <div className="stat-info">
                <h3>Resolved</h3>
                <p className="stat-number">{stats.closed}</p>
              </div>
            </div>
          </div>

          <div className="dashboard-actions">
            <Link to="/tickets" className="btn btn-primary action-button">
              Manage Tickets
            </Link>
          </div>

          <div className="quick-links">
            <h2>Quick Actions</h2>
            <div className="links-grid">
              <Link to="/tickets?create=new" className="quick-link-card">
                <div className="link-icon">➕</div>
                <h3>Create New Ticket</h3>
                <p>Add a new support ticket</p>
              </Link>
              
              <Link to="/tickets?status=open" className="quick-link-card">
                <div className="link-icon">👀</div>
                <h3>View Open Tickets</h3>
                <p>Check pending issues</p>
              </Link>
              
              <Link to="/tickets?status=closed" className="quick-link-card">
                <div className="link-icon">📊</div>
                <h3>View Reports</h3>
                <p>Analyze resolved tickets</p>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;