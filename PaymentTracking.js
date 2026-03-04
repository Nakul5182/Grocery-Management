import React from "react";

function PaymentTracking() {
  return (
    <div>
      <h2>Payment Tracking</h2>

      <div className="grid">
        <div className="card">💵 Cash Payments</div>
        <div className="card">📱 UPI Payments</div>
        <div className="card">💳 Card Payments</div>
        <div className="card">🌐 Online vs Offline Report</div>
      </div>
    </div>
  );
}

export default PaymentTracking;