// Components/PestIdentifier.jsx
const PestIdentifier = () => {
  const pests = [
    { name: "Aphids", solution: "Use neem oil spray" },
    { name: "Bollworm", solution: "Apply Bacillus thuringiensis" }
  ];

  return (
    <div className="pest-identifier">
      <h2>🐛 Common Pests</h2>
      <div className="pest-list">
        {pests.map(pest => (
          <div key={pest.name} className="pest-item">
            <h3>{pest.name}</h3>
            <p>Solution: {pest.solution}</p>
          </div>
        ))}
      </div>
    </div>
  );
};