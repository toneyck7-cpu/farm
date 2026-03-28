import React from 'react';
import { MapPin, ZoomIn, Layers } from 'lucide-react';
import './Widgets.css';

export default function SatelliteMap() {
  return (
    <div className="glass-panel map-panel animate-fade-in" style={{ animationDelay: '0.1s' }}>
      <div className="widget-header map-header">
        <h3>Plot Overview <MapPin size={16} color="var(--accent-orange)" /></h3>
        <div className="map-controls">
          <button className="icon-btn"><Layers size={16}/></button>
          <button className="icon-btn"><ZoomIn size={16}/></button>
        </div>
      </div>
      
      <div className="map-container">
        {/* Placeholder for actual interactive map / satellite tiles */}
        <div className="map-overlay">
          <div className="plot-marker healthy" style={{ top: '30%', left: '40%' }}>
            <span>Plot A (Maize)</span>
            <div className="pulse"></div>
          </div>
          <div className="plot-marker warning" style={{ top: '60%', left: '70%' }}>
            <span>Plot B (Coffee)</span>
            <div className="pulse"></div>
          </div>
        </div>
      </div>
      
      <div className="map-legend">
        <div className="legend-item"><span className="dot healthy"></span> Optimal NDVI</div>
        <div className="legend-item"><span className="dot warning"></span> Stress Detected</div>
      </div>
    </div>
  );
}
