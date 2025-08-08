// Components/EquipmentRental.jsx
const EquipmentRental = () => {
  const equipment = [
    { name: "Tractor", rate: "₹1500/day", contact: "9876543210" },
    { name: "Harvester", rate: "₹3000/day", contact: "9876543211" }
  ];

  return (
    <div className="equipment-rental">
      <h2>🚜 Equipment Rental</h2>
      <div className="equipment-list">
        {equipment.map(item => (
          <div key={item.name} className="equipment-item">
            <h3>{item.name}</h3>
            <p>Rate: {item.rate}</p>
            <p>Contact: {item.contact}</p>
          </div>
        ))}
      </div>
    </div>
  );
};