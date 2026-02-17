import React from "react";

const CarList = ({ cars, onSelect, selectedCar }) => {
  return (
    <div className="car-grid">
      {cars.map((car) => (
        <div
          key={car._id || car.id}
          className={`car-card card ${selectedCar?._id === car._id || selectedCar?.id === car.id ? 'selected' : ''}`}
        >
          <div className="card-image-wrapper">
            <img src={car.image} className="card-img" alt={car.name} />
          </div>

          <div className="card-content">
            <div className="card-header">
              <h5 className="card-title">{car.name}</h5>
              <span className="price-tag">{car.price}</span>
            </div>
            <p className="card-meta">
              {car.seats} seats • {car.type}
            </p>
            <button
              className={`btn w-100 ${(selectedCar?._id === car._id || selectedCar?.id === car.id) ? 'btn-selected' : 'btn-primary'}`}
              onClick={() => onSelect(car)}
            >
              {(selectedCar?._id === car._id || selectedCar?.id === car.id) ? 'Selected' : 'Select Car'}
            </button>
          </div>
        </div>
      ))}
      <style>{`
        .car-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.5rem;
        }
        .car-card {
           padding: 0;
           overflow: hidden;
           border: 1px solid var(--glass-border);
           cursor: pointer;
        }
        .car-card.selected {
           border-color: var(--accent);
           box-shadow: 0 0 20px rgba(139, 92, 246, 0.4);
        }
        .card-image-wrapper {
          height: 180px;
          overflow: hidden;
          background: #1e293b;
        }
        .card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .car-card:hover .card-img {
          transform: scale(1.1);
        }
        .card-content {
          padding: 1.5rem;
        }
        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }
        .card-title {
          font-size: 1.2rem;
          margin: 0;
        }
        .price-tag {
          background: rgba(79, 70, 229, 0.1);
          color: var(--accent);
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 600;
        }
        .card-meta {
          color: var(--text-muted);
          margin-bottom: 1.5rem;
          font-size: 0.95rem;
        }
        .btn-selected {
          background: var(--accent);
          color: white;
        }
        .w-100 {
          width: 100%;
        }
      `}</style>
    </div>
  );
};

export default CarList;
