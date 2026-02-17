import React, { useState, useEffect } from "react";
import CarList from "../components/CarList";
import BookingForm from "../components/BookingForm";

const Home = () => {
  const [selectedCar, setSelectedCar] = useState(null);

  const [cars, setCars] = useState([]);

  useEffect(() => {
    fetch('/api/cars')
      .then(res => res.json())
      .then(data => setCars(data))
      .catch(err => console.error("Error fetching cars:", err));
  }, []);

  return (
    <div className="home-container">
      <section className="hero-section animate-fade-in">
        <div className="hero-content">
          <h1>Find Your Perfect Drive</h1>
          <p>Premium cars. Instant time-slot booking. No hassle.</p>
        </div>
      </section>

      <div className="content-grid">
        <div className="car-selection">
          <h2 className="section-title">Available Cars</h2>
          <CarList cars={cars} onSelect={setSelectedCar} selectedCar={selectedCar} />
        </div>

        <div className="booking-panel">
          <h2 className="section-title">Book Your Slot</h2>
          <div className="booking-card-wrapper">
            {selectedCar ? (
              <BookingForm selectedCar={selectedCar} />
            ) : (
              <div className="empty-state card">
                <p>Select a car from the left to view available time slots.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .home-container {
          padding-top: 2rem;
        }
        .hero-section {
          text-align: center;
          margin-bottom: 4rem;
          padding: 3rem 1rem;
          background: linear-gradient(rgba(15, 23, 42, 0.6), rgba(15, 23, 42, 0.6)), url('/cars/creta.png');
          background-size: cover;
          background-position: center;
          border-radius: 24px;
          border: 1px solid var(--glass-border);
          box-shadow: var(--shadow-lg);
          position: relative;
          overflow: hidden;
        }
        .hero-content {
          position: relative;
          z-index: 1;
        }
        .hero-content h1 {
          font-size: 3.5rem;
          background: linear-gradient(to right, #fff, #94a3b8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 1rem;
        }
        .hero-content p {
          font-size: 1.25rem;
          color: #cbd5e1;
        }
        .content-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 2rem;
          align-items: start;
        }
        .section-title {
          margin-bottom: 1.5rem;
          font-size: 1.5rem;
          color: var(--text-main);
        }
        .empty-state {
          min-height: 300px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: var(--text-muted);
        }
        @media (max-width: 768px) {
          .content-grid {
            grid-template-columns: 1fr;
          }
          .hero-content h1 {
            font-size: 2.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
