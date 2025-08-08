import React from 'react';
import './AgricultureData.css';

const AgricultureData = ({ darkMode }) => {
  const cropData = [
    {
      name: "Rice",
      temp: "20–35°C",
      rainfall: "1000–2000mm",
      soil: "Clay loam",
      ph: "5.0–6.5",
      season: "Kharif (June–Oct)"
    },
    {
      name: "Wheat",
      temp: "12–25°C",
      rainfall: "750–1000mm",
      soil: "Loamy",
      ph: "6.0–7.0",
      season: "Rabi (Nov–March)"
    },
    // Add all other crops similarly
  ];

  const soilData = [
    {
      type: "Alluvial",
      description: "Fertile, found in river plains",
      crops: "Rice, wheat, sugarcane"
    },
    {
      type: "Black Soil",
      description: "Moisture-retentive, rich in iron",
      crops: "Cotton, groundnut, soybean"
    },
    // Add all other soil types
  ];

  const fertilizerData = [
    {
      crop: "Rice",
      nitrogen: "100",
      phosphorus: "50",
      potassium: "50"
    },
    {
      crop: "Wheat",
      nitrogen: "120",
      phosphorus: "60",
      potassium: "40"
    },
    // Add all other fertilizer data
  ];

  return (
    <div className={`agriculture-data ${darkMode ? 'dark' : 'light'}`}>
      <h1>🌾 Agriculture Data</h1>
      
      <section className="data-section">
        <h2>Common Crop Requirements</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Crop</th>
                <th>Temperature (°C)</th>
                <th>Rainfall (mm)</th>
                <th>Soil Type</th>
                <th>pH Range</th>
                <th>Season</th>
              </tr>
            </thead>
            <tbody>
              {cropData.map((crop, index) => (
                <tr key={index}>
                  <td>{crop.name}</td>
                  <td>{crop.temp}</td>
                  <td>{crop.rainfall}</td>
                  <td>{crop.soil}</td>
                  <td>{crop.ph}</td>
                  <td>{crop.season}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="data-section">
        <h2>Soil Types in Agriculture</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Soil Type</th>
                <th>Description</th>
                <th>Best for Crops</th>
              </tr>
            </thead>
            <tbody>
              {soilData.map((soil, index) => (
                <tr key={index}>
                  <td>{soil.type}</td>
                  <td>{soil.description}</td>
                  <td>{soil.crops}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="data-section">
        <h2>Fertilizer Usage (NPK Requirements - kg/hectare)</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Crop</th>
                <th>Nitrogen (N)</th>
                <th>Phosphorus (P)</th>
                <th>Potassium (K)</th>
              </tr>
            </thead>
            <tbody>
              {fertilizerData.map((fert, index) => (
                <tr key={index}>
                  <td>{fert.crop}</td>
                  <td>{fert.nitrogen}</td>
                  <td>{fert.phosphorus}</td>
                  <td>{fert.potassium}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default AgricultureData;