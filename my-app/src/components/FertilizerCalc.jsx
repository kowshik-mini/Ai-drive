import React, { useState } from 'react';
import './FertilizerCalc.css';

const FertilizerCalc = ({ darkMode }) => {
  const [area, setArea] = useState(1);
  const [crop, setCrop] = useState("Wheat");

  const requirements = {
    "Wheat": { N: 120, P: 60, K: 40 },
    "Rice": { N: 100, P: 50, K: 50 },
    "Cotton": { N: 150, P: 75, K: 75 },
    "Maize": { N: 120, P: 60, K: 40 },
    "Sugarcane": { N: 250, P: 100, K: 100 }
  };

  return (
    <div className={`fertilizer-calc ${darkMode ? 'dark' : 'light'}`}>
      <h1>🧪 Fertilizer Calculator</h1>
      
      <div className="input-group">
        <label>
          Select Crop:
          <select 
            value={crop} 
            onChange={(e) => setCrop(e.target.value)}
            className="crop-select"
          >
            {Object.keys(requirements).map((cropName) => (
              <option key={cropName} value={cropName}>
                {cropName}
              </option>
            ))}
          </select>
        </label>
        
        <label>
          Area (hectares):
          <input 
            type="number" 
            value={area} 
            onChange={(e) => setArea(parseFloat(e.target.value))}
            min="0.1" 
            step="0.1"
            className="area-input"
          />
        </label>
      </div>

      <div className="results">
        <h2>Fertilizer Requirements (kg):</h2>
        <div className="result-item">
          <span>Nitrogen (N):</span>
          <span className="result-value">{(requirements[crop].N * area).toFixed(1)} kg</span>
        </div>
        <div className="result-item">
          <span>Phosphorus (P):</span>
          <span className="result-value">{(requirements[crop].P * area).toFixed(1)} kg</span>
        </div>
        <div className="result-item">
          <span>Potassium (K):</span>
          <span className="result-value">{(requirements[crop].K * area).toFixed(1)} kg</span>
        </div>
      </div>
    </div>
  );
};

export default FertilizerCalc; 