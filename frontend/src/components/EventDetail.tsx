import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaClock, FaMapMarkerAlt, FaCalendarAlt, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';
import { EVENTS } from '../data/events';
import './EventDetail.css';

const EventDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const event = EVENTS.find(e => e.id === id) ?? null;

    if (!event) return <div className="ed-loading">Event not found.</div>;

    return (
        <div className="ed-container aura-bg">
            <div className="ed-hero" style={{ backgroundImage: `url(${event.image})` }}>
                <div className="ed-hero-overlay">
                    <button className="ed-back-btn" onClick={() => navigate(-1)}>
                        <FaArrowLeft /> Back
                    </button>
                    <div className="ed-hero-content">
                        <div className="ed-date-badge">
                            <span className="ed-day">{event.day}</span>
                            <span className="ed-month">{event.month}</span>
                        </div>
                        <h1>{event.title}</h1>
                        <div className="ed-meta">
                            <span><FaCalendarAlt /> {event.date}</span>
                            <span><FaClock /> {event.time}</span>
                            <span><FaMapMarkerAlt /> {event.location}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="ed-body">
                <div className="ed-details-section">
                    <h2>About This Event</h2>
                    {event.details.map((para, i) => <p key={i}>{para}</p>)}
                </div>
                <div className="ed-highlights-section">
                    <h2>Highlights</h2>
                    <ul className="ed-highlights-list">
                        {event.highlights.map((item, i) => (
                            <li key={i}><FaCheckCircle className="ed-check-icon" /><span>{item}</span></li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default EventDetail;
