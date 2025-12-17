import { useState } from 'react';
import './Home.css';

function Home() {
  const [appointmentForm, setAppointmentForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    service: ''
  });

  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState({ type: '', title: '', message: '' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAppointmentForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Send appointment data to backend
      const response = await fetch('https://final-cs3870-backend.onrender.com/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(appointmentForm),
      });

      const data = await response.json();

      if (response.ok) {
        setModalMessage({
          type: 'success',
          title: 'Appointment Confirmed!',
          message: `Thank you, ${appointmentForm.name}! Your appointment has been booked successfully. We will contact you shortly at ${appointmentForm.email} to confirm your appointment.`
        });
        setShowModal(true);
        // Clear form
        setAppointmentForm({
          name: '',
          email: '',
          phone: '',
          date: '',
          service: ''
        });
      } else {
        setModalMessage({
          type: 'error',
          title: 'Booking Failed',
          message: data.message || 'Failed to book appointment. Please try again.'
        });
        setShowModal(true);
      }
    } catch (error) {
      console.error('Error booking appointment:', error);
      setModalMessage({
        type: 'error',
        title: 'Connection Error',
        message: 'Failed to book appointment. Please check your connection and try again.'
      });
      setShowModal(true);
    }
  };

  return (
    <div className="home">
      {/* Confirmation Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className={`modal-header ${modalMessage.type}`}>
              <h2>{modalMessage.title}</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            <div className="modal-body">
              <div className={`modal-icon ${modalMessage.type}`}>
                {modalMessage.type === 'success' ? '✓' : '✕'}
              </div>
              <p>{modalMessage.message}</p>
            </div>
            <div className="modal-footer">
              <button className="modal-button" onClick={() => setShowModal(false)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to <span className="cursive-text">Stella Maris</span> Clinic</h1>
          <p className="hero-subtitle">Your Health, Our Priority</p>
          <p className="hero-description">
            Providing compassionate and comprehensive healthcare services to our community
          </p>
          <button className="cta-button" onClick={() => document.getElementById('appointment').scrollIntoView({ behavior: 'smooth' })}>
            Book an Appointment
          </button>
        </div>
      </section>

      {/* Services Section */}
      <section className="services">
        <div className="container">
          <h2>Our Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <img src="/Therapy.jpg" alt="Therapy" className="service-image" />
              <h3>Therapy</h3>
              <p>Professional mental health counseling and therapeutic support</p>
            </div>
            <div className="service-card">
              <img src="/Suplements.jpg" alt="Nutrition & Supplements" className="service-image" />
              <h3>Nutrition & Supplements</h3>
              <p>Personalized nutrition plans and supplement guidance for optimal health</p>
            </div>
            <div className="service-card">
              <img src="/Advising.jpg" alt="Medical Advising" className="service-image" />
              <h3>Medical Advising</h3>
              <p>Expert medical consultation and personalized health guidance</p>
            </div>
            <div className="service-card">
              <img src="/family1.jpg" alt="Family Medicine" className="service-image" />
              <h3>Family Medicine</h3>
              <p>Comprehensive healthcare for patients of all ages and life stages</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>About Our Clinic</h2>
              <p>
                With over 20 years of experience in the medical feild, Stella Maris Clinic has been a trusted healthcare provider
                in our community. Our team of dedicated healthcare professionals is committed to delivering
                personalized, high-quality medical care in a comfortable and welcoming environment.
              </p>
              <p>
                We believe in treating the whole person, not just symptoms. Our comprehensive approach
                combines the latest medical technology with compassionate care to ensure the best outcomes
                for our patients.
              </p>
            </div>
            <div className="about-stats">
              <div className="stat">
                <h3>20+</h3>
                <p>Years of Service</p>
              </div>
              <div className="stat">
                <h3>50+</h3>
                <p>Healthcare Professionals</p>
              </div>
              <div className="stat">
                <h3>10,000+</h3>
                <p>Patients Served</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment Section */}
      <section className="appointment" id="appointment">
        <div className="container">
          <h2>Book an Appointment</h2>
          <form className="appointment-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={appointmentForm.name}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={appointmentForm.email}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={appointmentForm.phone}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="date">Preferred Date</label>
              <input
                type="date"
                id="date"
                name="date"
                value={appointmentForm.date}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="service">Service</label>
              <select
                id="service"
                name="service"
                value={appointmentForm.service}
                onChange={handleInputChange}
                required
              >
                <option value="">Select a service</option>
                <option value="therapy">Therapy</option>
                <option value="nutrition">Nutrition & Supplements</option>
                <option value="advising">Medical Advising</option>
                <option value="family">Family Medicine</option>
              </select>
            </div>
            <button type="submit" className="submit-button">Request Appointment</button>
          </form>
        </div>
      </section>

      {/* Contact Information */}
      <section className="contact-info">
        <div className="container">
          <h2>Visit Us</h2>
          <div className="contact-grid">
            <div className="contact-item">
              <h3> Location</h3>
              <p>15 South Park Ave<br />Fond Du Lac, WI 54935</p>
            </div>
            <div className="contact-item">
              <h3> Contact</h3>
              <p>Phone: (123) 456-7890<br />Email: info@healthcareclinic.com</p>
            </div>
            <div className="contact-item">
              <h3>Clinic Hours</h3>
              <p>Monday - Friday: 8:00 AM - 6:00 PM<br />Saturday: 9:00 AM - 2:00 PM<br />Sunday: Closed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 Stella Maris Clinic. All rights reserved.</p>
          <a href="/creator" className="creator-link">Project Information</a>
        </div>
      </footer>
    </div>
  );
}

export default Home;
