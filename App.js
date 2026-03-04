import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import ProductInventory from "./components/ProductInventory";
import BillingSales from "./components/BillingSales";
import PaymentTracking from "./components/PaymentTracking";
import AnalyticsDashboard from "./components/AnalyticsDashboard";
import StockPrediction from "./components/StockPrediction";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("inventory");

  const renderPage = () => {
    switch (activePage) {
      case "inventory":
        return <ProductInventory />;
      case "billing":
        return <BillingSales />;
      case "payment":
        return <PaymentTracking />;
      case "analytics":
        return <AnalyticsDashboard />;
      case "prediction":
        return <StockPrediction />;
      default:
        return <ProductInventory />;
    }
  };

  return (
    <div className="app">
      <Sidebar setActivePage={setActivePage} />
      <div className="content">{renderPage()}</div>
    </div>
  );
}

export default App;