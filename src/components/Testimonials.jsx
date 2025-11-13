import "./Testimonials.css";

function Testimonials() {
  const testimonials = [
    {
      name: "Abdullah",
      role: "Customer",
      image:
        "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200",
      text: "Excellent car repair and restoration services. Outstanding workmanship. I will refer ALL my family and friends and hope that they will most certainly benefit as well from your services!",
      rating: 5,
    },
    {
      name: "Effe",
      role: "Customer",
      image:
        "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200",
      text: "Very affordable and quality services. These guys did a fantastic job on my car. I couldn't be happier with their work and they are literally the most affordable company that I have come across, and they delivered really fast. All work was done in record time. I am very happy.",
      rating: 5,
      highlight: true,
    },
    {
      name: "Naeel",
      role: "Customer",
      image:
        "https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=200",
      text: "Staff at Adnan Auto Repair Garage is very friendly and most of all their services is really very cheap. We have been doing business with you guys for years and we think you have a long way to go. Congratulations!",
      rating: 5,
    },
  ];

  return (
    <section className="testimonials">
      <div className="container">
        <p className="testimonials-label">OUR TESTIMONIALS</p>
        <h2 className="testimonials-title">Our Clients Say!</h2>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`testimonial-card ${
                testimonial.highlight ? "highlight" : ""
              }`}
            >
              <div className="testimonial-header">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="testimonial-avatar"
                />
                <div className="testimonial-info">
                  <h4 className="testimonial-name">{testimonial.name}</h4>
                  <p className="testimonial-role">{testimonial.role}</p>
                </div>
              </div>
              <div className="testimonial-rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="star">
                    ★
                  </span>
                ))}
              </div>
              <p className="testimonial-text">{testimonial.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
