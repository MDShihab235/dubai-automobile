import "./Statistics.css";

function Statistics() {
  const stats = [
    { icon: "✓", number: "1", label: "Years In Business" },
    { icon: "👥", number: "89", label: "Expert Technicians" },
    { icon: "😊", number: "105", label: "Satisfied Clients" },
  ];

  return (
    <section className="statistics">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Statistics;
