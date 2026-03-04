import React from "react";
import StockPrediction from "./StockPrediction";
import ProductInventory from "./ProductInventory";
import BillingSales from "./BillingSales";
import PaymentTracking from "./PaymentTracking";
import AnalyticsDashboard from "./AnalyticsDashboard";
import "../App.css";


function Sidebar({ setActivePage }) {
  return (
    <div className="sidebar">
      <h2>Grocery Admin</h2>

      <button onClick={() => setActivePage("inventory")}>
        Product & Inventory
      </button>

      <button onClick={() => setActivePage("billing")}>
        Billing & Sales
      </button>

      <button onClick={() => setActivePage("payment")}>
        Payment Tracking
      </button>

      <button onClick={() => setActivePage("analytics")}>
        Analytics Dashboard
      </button>

      <button onClick={() => setActivePage("prediction")}>
        Stock Prediction
      </button>
    </div>
  );
}

export default Sidebar;