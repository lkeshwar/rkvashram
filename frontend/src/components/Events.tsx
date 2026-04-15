import React, { useEffect, useState } from 'react';
import { FaClock, FaMapMarkerAlt, FaCalendarAlt, FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { fetchEvents } from '../services/api';
import './Events.css';

const Events: React.FC = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState<any[]>([]);
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 3;

  useEffect(() => {
    fetchEvents().then(setEvents).catch(console.error);
  }, []);

  const prevSlide = () => { if (startIndex > 0) setStartIndex(startIndex - 1); };
  const nextSlide = () => { if (startIndex + visibleCount < events.length) setStartIndex(startIndex + 1); };

  return (
    <section className="events-section-v2 aura-bg">
      <div className="events-container">
        <div className="events-header-v2">
          <h2 className="events-heading-v2">Upcoming Events</h2>
          <p className="events-subtitle-v2">Join our spiritual and educational gatherings at the Ashrama.</p>
        </div>

        <div className="events-slider-wrapper-v2">
          {events.length > visibleCount && (
            <button className={`slider-nav prev ${startIndex === 0 ? 'disabled' : ''}`} onClick={prevSlide} disabled={startIndex === 0}>
              <FaArrowLeft />
            </button>
          )}

          <div className="events-grid-v2">
            {events.slice(startIndex, startIndex + visibleCount).map((event) => (
              <div className="event-card-v2" key={event.id}>
                <div className="event-image-box">
                  <img src={event.image} alt={event.title} className="event-photo" />
                  <div className="event-glass-date">
                    <span className="glass-day">{event.day}</span>
                    <span className="glass-month">{event.month}</span>
                  </div>
                  <div className="image-overlay-v2">
                    <button className="register-now-btn">RSVP Now</button>
                  </div>
                </div>
                <div className="event-content-v2">
                  <h3 className="event-title-v2">{event.title}</h3>
                  <div className="event-meta-v2">
                    <div className="meta-item"><FaCalendarAlt className="meta-icon" /><span>{event.date}</span></div>
                    <div className="meta-item"><FaClock className="meta-icon" /><span>{event.time}</span></div>
                    <div className="meta-item"><FaMapMarkerAlt className="meta-icon" /><span>{event.location}</span></div>
                  </div>
                  <p className="event-snippet">{event.description}</p>
                  <div className="event-footer-v2">
                    <button className="details-btn" onClick={() => navigate(`/events/${event.id}`)}>View Details</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {events.length > visibleCount && (
            <button className={`slider-nav next ${startIndex + visibleCount >= events.length ? 'disabled' : ''}`} onClick={nextSlide} disabled={startIndex + visibleCount >= events.length}>
              <FaArrowRight />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Events;
