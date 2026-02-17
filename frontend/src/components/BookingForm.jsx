import React, { useState, useEffect } from "react";

const BookingForm = ({ selectedCar }) => {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [userName, setUserName] = useState("");

  // Generate 1-hour slots from 9 AM to 6 PM
  const generateSlots = (dateString) => {
    const slots = [];
    const date = new Date(dateString);
    const startHour = 9;
    const endHour = 18; // 6 PM

    for (let i = startHour; i < endHour; i++) {
      const start = new Date(date);
      start.setHours(i, 0, 0, 0);

      const end = new Date(date);
      end.setHours(i + 1, 0, 0, 0);

      slots.push({ start, end, label: `${i}:00 - ${i + 1}:00` });
    }
    return slots;
  };

  const [availableSlots, setAvailableSlots] = useState([]);

  useEffect(() => {
    if (selectedCar && selectedDate) {
      fetchBookings();
    }
  }, [selectedCar, selectedDate]);

  useEffect(() => {
    if (selectedDate) {
      const slots = generateSlots(selectedDate);
      setAvailableSlots(slots);
      setSelectedSlot(null); // Reset selection
    }
  }, [selectedDate]);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/bookings?carId=${selectedCar._id || selectedCar.id}&date=${selectedDate}`);
      const data = await res.json();
      setBookings(data);
    } catch (err) {
      console.error("Error fetching bookings:", err);
    } finally {
      setLoading(false);
    }
  };

  const isSlotBooked = (slot) => {
    return bookings.some(b => {
      const bStart = new Date(b.startTime).getTime();
      const bEnd = new Date(b.endTime).getTime();
      const sStart = slot.start.getTime();
      const sEnd = slot.end.getTime();

      // Check overlap: (StartA < EndB) and (EndA > StartB)
      return (sStart < bEnd && sEnd > bStart);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedSlot || !selectedDate || !userName) return;

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          carId: selectedCar._id || selectedCar.id,
          userName,
          startTime: selectedSlot.start.toISOString(),
          endTime: selectedSlot.end.toISOString()
        })
      });

      const data = await res.json();
      if (data.success) {
        alert("Booking Confirmed!");
        fetchBookings(); // Refresh slots
        setSelectedSlot(null);
        setUserName("");
      } else {
        alert(data.msg || "Booking failed");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  return (
    <div className="booking-form-container card">
      <h3 className="form-title">Book Your Ride</h3>
      <div className="selected-car-info">
        <span>Selected Car:</span>
        <strong>{selectedCar.name}</strong>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter your name"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Date</label>
          <input
            type="date"
            required
            onChange={(e) => setSelectedDate(e.target.value)}
            className="form-control"
          />
        </div>

        {selectedDate && (
          <div className="form-group">
            <label>Select Time Slot</label>
            <div className="slots-grid">
              {availableSlots.map((slot, index) => {
                const booked = isSlotBooked(slot);
                return (
                  <button
                    key={index}
                    type="button"
                    disabled={booked}
                    className={`slot-btn ${selectedSlot === slot ? 'active' : ''} ${booked ? 'booked' : ''}`}
                    onClick={() => setSelectedSlot(slot)}
                  >
                    {slot.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <button
          type="submit"
          className="btn btn-primary w-100"
          style={{ marginTop: '1.5rem' }}
          disabled={!selectedSlot || loading}
        >
          {loading ? "Checking..." : "Confirm Booking"}
        </button>
      </form>

      <style>{`
        .booking-form-container {
           background: rgba(15, 23, 42, 0.6);
        }
        .form-title {
          margin-bottom: 1.5rem;
          background: var(--gradient-main);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .selected-car-info {
          display: flex;
          justify-content: space-between;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          margin-bottom: 1.5rem;
          border: 1px solid var(--glass-border);
        }
        .form-group {
          margin-bottom: 1.25rem;
        }
        .form-control {
            width: 100%;
            padding: 0.75rem;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid var(--glass-border);
            border-radius: 8px;
            color: white;
            font-size: 1rem;
        }
        .form-control:focus {
            outline: none;
            border-color: var(--accent);
        }
        .slots-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 0.75rem;
            max-height: 200px;
            overflow-y: auto;
            margin-top: 0.5rem;
        }
        .slot-btn {
            padding: 0.5rem;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid var(--glass-border);
            border-radius: 6px;
            color: var(--text-muted);
            cursor: pointer;
            transition: all 0.2s;
            font-size: 0.9rem;
        }
        .slot-btn:hover:not(:disabled) {
            border-color: var(--accent);
            color: white;
        }
        .slot-btn.active {
            background: var(--accent);
            color: white;
            border-color: var(--accent);
        }
        .slot-btn.booked {
            background: rgba(239, 68, 68, 0.2);
            color: #fca5a5;
            cursor: not-allowed;
            text-decoration: line-through;
        }
      `}</style>
    </div>
  );
};

export default BookingForm;
