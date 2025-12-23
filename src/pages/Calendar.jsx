import React from 'react';
import { ChevronLeft, ChevronRight, MapPin, Clock } from 'lucide-react';

const EVENTS = [
    { id: 1, title: 'Annual Tech Symposium', date: 24, day: 'Fri', time: '10:00 AM', location: 'Main Auditorium', type: 'Academic' },
    { id: 2, title: 'Basketball Finals: CSE vs ME', date: 25, day: 'Sat', time: '4:00 PM', location: 'Sports Complex', type: 'Sports' },
    { id: 3, title: 'Music Club Jam Session', date: 26, day: 'Sun', time: '6:00 PM', location: 'Amphitheater', type: 'Cultural' },
    { id: 4, title: 'Guest Lecture: AI Ethics', date: 28, day: 'Tue', time: '11:00 AM', location: 'Seminar Hall B', type: 'Academic' },
];

export default function Calendar() {
    return (
        <div className="grid-3" style={{ gridTemplateColumns: '1fr 350px' }}>

            {/* Main Calendar View */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2 className="text-xl font-bold">October 2024</h2>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn-icon"><ChevronLeft /></button>
                        <button className="btn-icon"><ChevronRight /></button>
                    </div>
                </div>

                {/* Simple Grid Mockup */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '1rem', textAlign: 'center', marginBottom: '1rem' }}>
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                        <div key={d} className="text-muted" style={{ fontSize: '0.875rem' }}>{d}</div>
                    ))}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.5rem', flex: 1 }}>
                    {Array.from({ length: 31 }, (_, i) => i + 1).map(day => (
                        <div
                            key={day}
                            style={{
                                aspectRatio: '1',
                                borderRadius: '0.5rem',
                                border: '1px solid hsl(var(--border))',
                                display: 'flex',
                                flexDirection: 'column',
                                padding: '0.5rem',
                                cursor: 'pointer',
                                backgroundColor: [24, 25, 28].includes(day) ? 'hsl(var(--primary)/0.05)' : 'transparent',
                                borderColor: [24, 25, 28].includes(day) ? 'hsl(var(--primary))' : 'hsl(var(--border))'
                            }}
                        >
                            <span style={{ fontSize: '0.875rem', fontWeight: [24, 25, 28].includes(day) ? 600 : 400 }}>{day}</span>
                            {[24, 25, 28].includes(day) && (
                                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'hsl(var(--primary))', marginTop: 'auto', alignSelf: 'center' }}></div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Upcoming Events Sidebar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div className="card">
                    <h3 className="font-bold" style={{ marginBottom: '1rem' }}>Upcoming Events</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {EVENTS.map(event => (
                            <div key={event.id} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                <div style={{ width: '3.5rem', height: '3.5rem', background: 'hsl(var(--bg-body))', borderRadius: '0.75rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: '1px solid hsl(var(--border))' }}>
                                    <span className="font-bold" style={{ fontSize: '1.1rem' }}>{event.date}</span>
                                    <span className="text-muted" style={{ fontSize: '0.7rem', textTransform: 'uppercase' }}>{event.day}</span>
                                </div>
                                <div>
                                    <div className="font-bold">{event.title}</div>
                                    <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.8rem', color: 'hsl(var(--text-muted))', marginTop: '0.2rem' }}>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}><Clock size={12} /> {event.time}</span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}><MapPin size={12} /> {event.location}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="btn btn-primary" style={{ width: '100%', marginTop: '1.5rem', justifyContent: 'center' }}>
                        Add Event
                    </button>
                </div>
            </div>

        </div>
    );
}
