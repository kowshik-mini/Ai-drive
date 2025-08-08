// Components/SoilHealth.jsx
const SoilHealth = () => {
  const soilData = {
    pH: 6.5,
    nitrogen: "Medium",
    phosphorus: "High",
    organicMatter: "2.5%"
  };

  return (
    <div className="soil-health">
      <h2>🌱 Soil Health Analysis</h2>
      <div className="soil-metrics">
        <div className="metric">
          <span>pH Level</span>
          <div className="value">{soilData.pH}</div>
        </div>
        <div className="metric">
          <span>Nitrogen</span>
          <div className="value">{soilData.nitrogen}</div>
        </div>
        <div className="metric">
          <span>Phosphorus</span>
          <div className="value">{soilData.phosphorus}</div>
        </div>
        <div className="metric">
          <span>Organic Matter</span>
          <div className="value">{soilData.organicMatter}</div>
        </div>
      </div>
    </div>
  );
};