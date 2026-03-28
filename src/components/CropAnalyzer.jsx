import React from 'react';
import { Camera, UploadCloud, AlertCircle } from 'lucide-react';
import './Widgets.css';

export default function CropAnalyzer() {
  return (
    <div className="glass-panel analyzer-panel animate-fade-in" style={{ animationDelay: '0.2s' }}>
      <div className="widget-header">
        <h3>Crop Health Scanner</h3>
        <span className="badge">Beta</span>
      </div>
      
      <div className="upload-area">
        <UploadCloud size={48} color="var(--accent-green)" />
        <p>Drag & drop leaf photo here</p>
        <span className="supported-formats">Supports JPG, PNG</span>
        <button className="dynamic-btn secondary">
          <Camera size={18} /> Take Photo
        </button>
      </div>

      <div className="recent-scans">
        <h4>Recent Analysis</h4>
        <div className="scan-item warning">
          <img src="https://images.unsplash.com/photo-1596704153065-27f311c626eb?w=50&h=50&fit=crop" alt="Coffee leaf rust" />
          <div className="scan-details">
            <p className="scan-title">Coffee Leaf</p>
            <p className="scan-result"><AlertCircle size={12}/> Possible Leaf Rust detected</p>
          </div>
        </div>
      </div>
    </div>
  );
}
