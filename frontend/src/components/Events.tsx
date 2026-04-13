import React, { useState, useEffect } from 'react';
import { FaClock, FaMapMarkerAlt, FaCalendarAlt, FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './Events.css';

const API_BASE_URL = 'http://localhost:8000';

interface Event {
  id: string;
  title: string;
  date: string;
  day: string;
  month: string;
  time: string;
  location: string;
  description: string;
  image: string;
}

const Events: React.FC = () => {
  const navigate = useNavigate();
  const [eventData, setEventData] = useState<Event[]>([]);
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 3;

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/events`)
      .then(res => res.json())
      .then(data => setEventData(data))
      .catch(err => console.error('Error fetching events:', err));
  }, []);

  const prevSlide = () => { if (startIndex > 0) setStartIndex(startIndex - 1); };
  const nextSlide = () => { if (startIndex + visibleCount < eventData.length) setStartIndex(startIndex + 1); };

  return (
    <section className="events-section-v2 aura-bg">
      <div className="events-container">
        <div className="events-header-v2">
          <h2 className="events-heading-v2">Upcoming Events</h2>
          <p className="events-subtitle-v2">Join our spiritual and educational gatherings at the Ashrama.</p>
        </div>

        <div className="events-slider-wrapper-v2">
          {eventData.length > visibleCount && (
            <button 
              className={`slider-nav prev ${startIndex === 0 ? 'disabled' : ''}`}
              onClick={prevSlide}
              disabled={startIndex === 0}
            >
              <FaArrowLeft />
            </button>
          )}

          <div className="events-grid-v2">
            {eventData.slice(startIndex, startIndex + visibleCount).map((event) => (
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
                    <div className="meta-item">
                      <FaCalendarAlt className="meta-icon" />
                      <span>{event.date}</span>
                    </div>
                    <div className="meta-item">
                      <FaClock className="meta-icon" />
                      <span>{event.time}</span>
                    </div>
                    <div className="meta-item">
                      <FaMapMarkerAlt className="meta-icon" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <p className="event-snippet">{event.description}</p>
                  <div className="event-footer-v2">
                    <button className="details-btn" onClick={() => navigate(`/events/${event.id}`)}>View Details</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {eventData.length > visibleCount && (
            <button 
              className={`slider-nav next ${startIndex + visibleCount >= eventData.length ? 'disabled' : ''}`}
              onClick={nextSlide}
              disabled={startIndex + visibleCount >= eventData.length}
            >
              <FaArrowRight />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Events;

