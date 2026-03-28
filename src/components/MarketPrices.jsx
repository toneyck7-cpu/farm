import React from 'react';
import { TrendingUp, TrendingDown, RefreshCw } from 'lucide-react';
import './Widgets.css';

export default function MarketPrices() {
  const prices = [
    { crop: 'Coffee (Arabica)', price: '2,800 RWF/kg', trend: 'up', change: '+2.4%' },
    { crop: 'Tea', price: '1,500 RWF/kg', trend: 'up', change: '+1.1%' },
    { crop: 'Maize', price: '450 RWF/kg', trend: 'down', change: '-5.2%' },
    { crop: 'Beans (Mixed)', price: '800 RWF/kg', trend: 'up', change: '+0.5%' },
    { crop: 'Irish Potatoes', price: '320 RWF/kg', trend: 'down', change: '-1.8%' },
  ];

  return (
    <div className="glass-panel market-panel animate-fade-in" style={{ animationDelay: '0.3s' }}>
      <div className="widget-header">
        <h3>Live Market Prices</h3>
        <button className="icon-btn" title="Refresh"><RefreshCw size={16} /></button>
      </div>
      
      <div className="prices-table">
        <div className="prices-header">
          <span>Commodity</span>
          <span>Avg. Price</span>
          <span>Trend</span>
        </div>
        {prices.map((item, index) => (
          <div className="price-row" key={index}>
            <span className="font-bold">{item.crop}</span>
            <span>{item.price}</span>
            <span className={`trend ${item.trend}`}>
              {item.trend === 'up' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              {item.change}
            </span>
          </div>
        ))}
      </div>
      
      <div className="market-footer">
        <p>Source: MINAGRI Databank (Updated 5 mins ago)</p>
      </div>
    </div>
  );
}
