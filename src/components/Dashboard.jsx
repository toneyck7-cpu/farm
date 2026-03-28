import React from 'react';
import SatelliteMap from './SatelliteMap';
import CropAnalyzer from './CropAnalyzer';
import MarketPrices from './MarketPrices';
import AdvisoryPanel from './AdvisoryPanel';
import './Dashboard.css';

export default function Dashboard() {
  return (
    <div className="dashboard-layout content-padding">
      <div className="dashboard-header animate-fade-in">
        <div>
          <h1>Welcome to <span className="accent-text">Chiengkuach Jok Farm</span></h1>
          <p className="subtitle">Here's your farm summary for today.</p>
        </div>
        <div className="weather-widget">
          <span className="temp">24°C</span>
          <span className="location">Kigali, Rwanda</span>
        </div>
      </div>
      
      <div className="dashboard-grid">
        <div className="main-column">
          <SatelliteMap />
          <div className="bottom-row">
            <CropAnalyzer />
            <MarketPrices />
          </div>
        </div>
        
        <div className="side-column">
          <AdvisoryPanel />
        </div>
      </div>
    </div>
  );
}
