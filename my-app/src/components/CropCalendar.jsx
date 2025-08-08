// Components/CropCalendar.jsx
const CropCalendar = () => {
  const crops = {
    "Rice": ["Jun", "Jul", "Aug", "Sep"],
    "Wheat": ["Nov", "Dec", "Jan", "Feb"],
    "Cotton": ["Jun", "Jul", "Aug", "Sep", "Oct"]
  };

  return (
    <div className="crop-calendar">
      <h2>🌾 Crop Planting Calendar</h2>
      <div className="calendar-grid">
        {Object.entries(crops).map(([crop, months]) => (
          <div key={crop} className="crop-item">
            <h3>{crop}</h3>
            <div className="months">
              {["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].map(month => (
                <span 
                  key={month} 
                  className={months.includes(month) ? "active" : ""}
                >
                  {month}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};