import React from 'react';
import { Sparkles, CloudRain, ShieldCheck, TrendingUp } from 'lucide-react';
import './Widgets.css';

export default function AdvisoryPanel() {
  return (
    <div className="glass-panel advisory-panel animate-fade-in" style={{ animationDelay: '0.4s' }}>
      <div className="widget-header">
        <h3>Smart Advisory</h3>
        <Sparkles size={16} color="var(--accent-orange)" />
      </div>
      
      <div className="advice-section">
        <div className="advice-card priority">
          <h4>Immediate Action <ShieldCheck size={16} /></h4>
          <p>Scan pattern on Plot B matches early-stage Coffee Leaf Rust. Apply approved fungicide (e.g., Copper-based) before rains begin.</p>
        </div>
        
        <div className="advice-card secondary-advice">
          <h4>Weather Forecast <CloudRain size={16} /></h4>
          <p>Heavy rains expected in Northern Province (Ruhengeri) next week. Ensure proper drainage for Irish Potatoes to prevent tuber rot.</p>
        </div>
        
        <div className="advice-card market-insight">
          <h4>Market Insight <TrendingUp size={16} /></h4>
          <p>Arabica coffee prices are up 2.4%. Suggest holding premium stock for 5-7 days if cash flow permits.</p>
        </div>
      </div>
    </div>
  );
}
