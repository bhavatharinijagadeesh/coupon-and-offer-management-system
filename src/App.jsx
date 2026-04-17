import React, { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Offers from "./pages/Offers";
import "./App.css";

function App() {
  const [page, setPage] = useState("dashboard");

  return (
    <div className="container">
      <h1>Coupon Management System</h1>

      <div className="tabs">
        <button onClick={() => setPage("dashboard")}>Dashboard</button>
        <button onClick={() => setPage("offers")}>Offers</button>
      </div>

      {page === "dashboard" ? <Dashboard /> : <Offers />}
    </div>
  );
}

export default App;
