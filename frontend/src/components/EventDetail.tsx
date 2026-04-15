import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaClock, FaMapMarkerAlt, FaCalendarAlt, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';
import { fetchEvent } from '../services/api';
import './EventDetail.css';

const EventDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [event, setEvent] = useState<any>(null);
    const [error, setError] = useState(false);

    useEffect(() => {
        if (!id) return;
        fetchEvent(id).then(setEvent).catch(() => setError(true));
    }, [id]);

    if (error) return <div className="ed-loading">Event not found.</div>;
    if (!event) return <div className="ed-loading">Loading...</div>;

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
                    {event.details?.map((para: string, i: number) => <p key={i}>{para}</p>)}
                </div>
                <div className="ed-highlights-section">
                    <h2>Highlights</h2>
                    <ul className="ed-highlights-list">
                        {event.highlights?.map((item: string, i: number) => (
                            <li key={i}><FaCheckCircle className="ed-check-icon" /><span>{item}</span></li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default EventDetail;
