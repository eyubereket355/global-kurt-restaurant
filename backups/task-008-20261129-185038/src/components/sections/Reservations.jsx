import { useState } from "react";

function Reservations() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  const today = new Date().toLocaleDateString("en-CA");

  return (
    <section className="section reservation-section" id="reservations">
      <div className="section-container reservation-container">
        <div className="reservation-intro">
          <span className="eyebrow">PLAN YOUR VISIT</span>
          <h2>Reserve a Table</h2>
          <div className="gold-line"></div>
          <p>
            Planning a visit? Enter your preferred reservation
            details below.
          </p>
          <p className="reservation-note">
            This is a preview reservation form. Online booking
            and restaurant notifications will be activated
            after owner approval.
          </p>
        </div>

        <form className="reservation-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>
              Your Name
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={form.name}
                onChange={updateField}
                required
              />
            </label>

            <label>
              Phone Number
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={form.phone}
                onChange={updateField}
                required
              />
            </label>
          </div>

          <div className="form-row">
            <label>
              Reservation Date
              <input
                type="date"
                name="date"
                min={today}
                value={form.date}
                onChange={updateField}
                required
              />
            </label>

            <label>
              Preferred Time
              <input
                type="time"
                name="time"
                value={form.time}
                onChange={updateField}
                required
              />
            </label>
          </div>

          <label>
            Number of Guests
            <input
              type="number"
              name="guests"
              min="1"
              max="30"
              value={form.guests}
              onChange={updateField}
              required
            />
          </label>

          <label>
            Special Request (Optional)
            <textarea
              name="message"
              placeholder="Anything we should know?"
              rows="4"
              value={form.message}
              onChange={updateField}
            />
          </label>

          <button className="gold-button" type="submit">
            Preview Reservation
          </button>

          {submitted && (
            <div className="reservation-feedback" role="status">
              <strong>Preview completed.</strong>
              <p>
                Your details have not been sent and no table
                has been booked. Restaurant booking
                integration will be connected after approval.
              </p>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

export default Reservations;
