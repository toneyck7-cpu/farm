import React from 'react';
import { Leaf, Map, Activity, ShoppingCart, User, Menu } from 'lucide-react';
import './Sidebar.css';

export default function Sidebar() {
  return (
    <div className="sidebar animate-fade-in">
      <div className="sidebar-header" style={{ alignItems: 'flex-start' }}>
        <Leaf size={32} color="#2ecc71" style={{ marginTop: '0.2rem' }} />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <h2>Agri<span className="accent-text">Vision</span></h2>
          <span style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--text-secondary)', marginTop: '-0.3rem', letterSpacing: '0.5px' }}>FOR PAN CHIENGKUACH JOK</span>
        </div>
      </div>
      
      <nav className="sidebar-nav">
        <button className="nav-item active">
          <Activity size={20} />
          <span>Dashboard</span>
        </button>
        <button className="nav-item">
          <Map size={20} />
          <span>Farm Maps</span>
        </button>
        <button className="nav-item">
          <Leaf size={20} />
          <span>Crop Scan</span>
        </button>
        <button className="nav-item">
          <ShoppingCart size={20} />
          <span>Market Prices</span>
        </button>
      </nav>
      
      <div className="sidebar-footer">
        <button className="nav-item">
          <User size={20} />
          <span>Profile</span>
        </button>
      </div>
    </div>
  );
}
