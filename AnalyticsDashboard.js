import React from "react";

function AnalyticsDashboard() {
  return (
    <div>
      <h2>Analytics Dashboard</h2>

      <div className="grid">
        <div className="card">📊 Daily Sales</div>
        <div className="card">📅 Monthly Sales</div>
        <div className="card">💰 Profit Reports</div>
        <div className="card">🔥 Best Selling Products</div>
        <div className="card">⚠ Low Stock Alerts</div>
      </div>
    </div>
  );
}

export default AnalyticsDashboard;