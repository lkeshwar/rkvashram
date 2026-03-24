import React from 'react';
import { FaClock, FaMapMarkerAlt } from 'react-icons/fa';
import './Events.css';

const Events: React.FC = () => {
  const eventData = [
    {
      id: 1,
      title: "Guru Purnima Celebration",
      date: "July 10, 2026",
      time: "8:00 AM - 12:00 PM",
      location: "Universal Temple",
      description: "Special Puja, Bhajans, and Discourse on the significance of the Guru.",
      image: "https://via.placeholder.com/400x250?text=Guru+Purnima" 
    },
    {
      id: 2,
      title: "Youth Convention",
      date: "August 15, 2026",
      time: "10:00 AM - 4:00 PM",
      location: "Vishwa Bhavaikya Bhavana",
      description: "A day dedicated to empowering youth through the teachings of Swami Vivekananda.",
      image: "https://via.placeholder.com/400x250?text=Youth+Convention"
    },
    {
      id: 3,
      title: "Spiritual Retreat (Sadhana Shivira)",
      date: "September 05, 2026",
      time: "6:00 AM - 6:00 PM",
      location: "Ashrama Premises",
      description: "Guided meditation, scriptural classes, and silent contemplation.",
      image: "https://via.placeholder.com/400x250?text=Sadhana+Shivira"
    }
  ];

  return (
    <section className="events-section">
      <div className="events-header">
        <h2 className="events-heading">Upcoming Events</h2>
        <div className="heading-underline"></div>
      </div>

      <div className="events-grid">
        {eventData.map((event) => (
          <div className="event-card" key={event.id}>
            <div className="event-image-wrapper">
              <img src={event.image} alt={event.title} className="event-img" />
              <div className="event-date-badge">
                <span className="badge-day">{event.date.split(' ')[1].replace(',', '')}</span>
                <span className="badge-month">{event.date.split(' ')[0]}</span>
              </div>
            </div>

            <div className="event-details">
              <h3 className="event-title">{event.title}</h3>
              
              <div className="event-info">
                <p><FaClock className="event-icon" /> {event.time}</p>
                <p><FaMapMarkerAlt className="event-icon" /> {event.location}</p>
              </div>

              <p className="event-desc">{event.description}</p>
              
              <button className="event-btn">Learn More</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Events;