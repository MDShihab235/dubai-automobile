import "./Technicians.css";

function Technicians() {
  const technicians = [
    {
      name: "Muhammad Shafique",
      role: "Head Manager",
      image:
        "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      name: "Ghayis Ahmed",
      role: "Managing Engineer",
      image:
        "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      name: "Sadad Ahmed",
      role: "Sr. Technician",
      image:
        "https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      name: "Abu Ali",
      role: "Technician",
      image:
        "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
  ];

  return (
    <section className="technicians">
      <div className="container">
        <p className="technicians-label">OUR TECHNICIANS</p>
        <h2 className="technicians-title">Our Expert Technicians</h2>
        <div className="technicians-grid">
          {technicians.map((tech, index) => (
            <div key={index} className="technician-card">
              <div className="technician-image">
                <img src={tech.image} alt={tech.name} />
              </div>
              <div className="technician-info">
                <h3 className="technician-name">{tech.name}</h3>
                <p className="technician-role">{tech.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Technicians;
