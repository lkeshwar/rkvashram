import React, { useState } from 'react';
import { FaClock, FaMapMarkerAlt, FaCalendarAlt, FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import './Events.css';

const Events: React.FC = () => {
  const eventData = [
    {
      id: 4,
      title: "Residential Summer Camp",
      date: "April 05 - 16, 2026",
      day: "05",
      month: "APR",
      time: "9 AM to 12 PM (Last Date Apr 3)",
      location: "Panchavati Kshetra, Tadas",
      description: "A 12-day residential camp for boys (9-15 years) featuring Yoga, Education, Arts, and Personality Development.",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80"
    },
    {
      id: 1,
      title: "Guru Purnima Celebration",
      date: "July 10, 2026",
      day: "10",
      month: "JUL",
      time: "8:00 AM - 12:00 PM",
      location: "Universal Temple",
      description: "Special Puja, Bhajans, and Discourse on the significance of the Guru at the Universal Temple.",
      image: "https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?w=800&q=80"
    },
    {
      id: 2,
      title: "Youth Convention",
      date: "August 15, 2026",
      day: "15",
      month: "AUG",
      time: "10:00 AM - 4:00 PM",
      location: "Vishwa Bhavaikya Bhavana",
      description: "A day dedicated to empowering youth through the teachings of Swami Vivekananda.",
      image: "https://images.unsplash.com/photo-1523240715632-d984bb4b970e?w=800&q=80"
    },
    {
      id: 3,
      title: "Spiritual Retreat (Sadhana Shivira)",
      date: "September 05, 2026",
      day: "05",
      month: "SEP",
      time: "6:00 AM - 6:00 PM",
      location: "Ashrama Premises",
      description: "Guided meditation, scriptural classes, and silent contemplation in a serene atmosphere.",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80"
    }
  ];

  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 3;

  const prevSlide = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - 1);
    }
  };

  const nextSlide = () => {
    if (startIndex + visibleCount < eventData.length) {
      setStartIndex(startIndex + 1);
    }
  };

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
                    <button className="details-btn">View Details</button>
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
