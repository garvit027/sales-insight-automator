import React, { useState } from "react";
import StatsBoard from "./components/StatsBoard";
import UploadCard from "./components/UploadCard";
import "./styles/dashboard.css";

function App() {
  const [dashboardData, setDashboardData] = useState(null);

  return (
    <div className="simple-container">
      <div className="glow-bg"></div>
      
      <header className="simple-header">
        <h1>Sales Insight Automator</h1>
        <p>Drop your CSV or XLSX file to instantly generate AI insights and email reports.</p>
      </header>
      
      <main className="simple-main">
        <section className="upload-section">
          <UploadCard onUploadComplete={(data) => setDashboardData(data)} />
        </section>

        {dashboardData && (
          <section className="results-section">
            <StatsBoard data={dashboardData} />
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
