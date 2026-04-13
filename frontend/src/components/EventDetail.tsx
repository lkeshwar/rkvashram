import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaClock, FaMapMarkerAlt, FaCalendarAlt, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';
import './EventDetail.css';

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
    details: string[];
    highlights: string[];
}

const EventDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [event, setEvent] = useState<Event | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`${API_BASE_URL}/api/events/${id}`)
            .then(res => {
                if (!res.ok) throw new Error('Event not found');
                return res.json();
            })
            .then(data => { setEvent(data); setLoading(false); })
            .catch(() => { setLoading(false); });
    }, [id]);

    if (loading) return <div className="ed-loading">Loading...</div>;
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
                    {event.details.map((para, i) => (
                        <p key={i}>{para}</p>
                    ))}
                </div>

                <div className="ed-highlights-section">
                    <h2>Highlights</h2>
                    <ul className="ed-highlights-list">
                        {event.highlights.map((item, i) => (
                            <li key={i}>
                                <FaCheckCircle className="ed-check-icon" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default EventDetail;
