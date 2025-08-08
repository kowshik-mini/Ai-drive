// Components/IrrigationScheduler.jsx
const IrrigationScheduler = () => {
  const [crop, setCrop] = useState("Wheat");
  const [schedule, setSchedule] = useState([]);

  useEffect(() => {
    // Simulate fetching irrigation data
    const schedules = {
      "Wheat": ["Monday", "Thursday"],
      "Rice": ["Daily"]
    };
    setSchedule(schedules[crop] || []);
  }, [crop]);

  return (
    <div className="irrigation-scheduler">
      <h2>💧 Irrigation Schedule</h2>
      <select value={crop} onChange={(e) => setCrop(e.target.value)}>
        <option>Wheat</option>
        <option>Rice</option>
      </select>
      <ul>
        {schedule.map((day, i) => (
          <li key={i}>{day}</li>
        ))}
      </ul>
    </div>
  );
};