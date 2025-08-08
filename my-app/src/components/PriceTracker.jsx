// Components/PriceTracker.jsx
const PriceTracker = () => {
  const prices = [
    { crop: "Wheat", price: 2100, unit: "quintal" },
    { crop: "Rice", price: 1850, unit: "quintal" }
  ];

  return (
    <div className="price-tracker">
      <h2>💰 Current Market Prices</h2>
      <table>
        <thead>
          <tr>
            <th>Crop</th>
            <th>Price (₹)</th>
            <th>Unit</th>
          </tr>
        </thead>
        <tbody>
          {prices.map(item => (
            <tr key={item.crop}>
              <td>{item.crop}</td>
              <td>{item.price}</td>
              <td>{item.unit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};