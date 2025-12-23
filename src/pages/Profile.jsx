import React from 'react';
import { MapPin, Link as LinkIcon, Mail, Calendar, Edit3 } from 'lucide-react';

export default function Profile() {
    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>

            {/* Profile Header */}
            <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: '2rem' }}>
                <div style={{ height: '180px', background: 'linear-gradient(to right, hsl(var(--primary)), hsl(var(--secondary)))' }}></div>
                <div style={{ padding: '0 2rem 2rem', position: 'relative' }}>
                    <div style={{
                        width: '120px',
                        height: '120px',
                        borderRadius: '50%',
                        border: '4px solid hsl(var(--bg-card))',
                        background: 'hsl(var(--text-main))',
                        color: 'white',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: 'bold',
                        marginTop: '-60px',
                        marginBottom: '1rem'
                    }}>
                        JS
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <h1 className="text-2xl font-bold">John Smith</h1>
                            <p className="text-muted" style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Computer Science Student • Class of 2025</p>

                            <div style={{ display: 'flex', gap: '1.5rem', color: 'hsl(var(--text-muted))', fontSize: '0.9rem' }}>
                                <span style={{ display: 'flex', items: 'center', gap: '0.5rem' }}><MapPin size={16} /> New York, USA</span>
                                <span style={{ display: 'flex', items: 'center', gap: '0.5rem' }}><Mail size={16} /> john.smith@campus.edu</span>
                                <span style={{ display: 'flex', items: 'center', gap: '0.5rem' }}><Calendar size={16} /> Joined Sept 2021</span>
                            </div>
                        </div>
                        <button className="btn" style={{ border: '1px solid hsl(var(--border))' }}>
                            <Edit3 size={16} /> Edit Profile
                        </button>
                    </div>
                </div>
            </div>

            {/* Content Grid */}
            <div className="grid-3" style={{ gridTemplateColumns: '1fr 300px' }}>

                {/* Left Column */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                    {/* About */}
                    <div className="card">
                        <h3 className="font-bold" style={{ marginBottom: '1rem' }}>About Me</h3>
                        <p style={{ lineHeight: '1.6', color: 'hsl(var(--text-muted))' }}>
                            Passionate about Full Stack Development and Artificial Intelligence. Currently working on a research project regarding LLMs.
                            President of the Coding Club and an active member of the Debate Society. Always open to collaborations on interesting projects!
                        </p>
                    </div>

                    {/* Activity */}
                    <div className="card">
                        <h3 className="font-bold" style={{ marginBottom: '1rem' }}>Recent Activity</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <ActivityItem
                                text="Commented on 'Best electives for 3rd year'"
                                time="2 hours ago"
                            />
                            <ActivityItem
                                text="Uploaded 'Data Structures Notes.pdf'"
                                time="1 day ago"
                            />
                            <ActivityItem
                                text="Joined group 'Robotics Team'"
                                time="3 days ago"
                            />
                        </div>
                    </div>
                </div>

                {/* Right Sidebar */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                    {/* Skills */}
                    <div className="card">
                        <h3 className="font-bold" style={{ marginBottom: '1rem' }}>Skills</h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                            {['React', 'Node.js', 'Python', 'UI/UX', 'Machine Learning', 'Git'].map(skill => (
                                <span key={skill} style={{ padding: '0.25rem 0.75rem', background: 'hsl(var(--bg-body))', borderRadius: '1rem', fontSize: '0.85rem', border: '1px solid hsl(var(--border))' }}>{skill}</span>
                            ))}
                        </div>
                    </div>

                    {/* Courses */}
                    <div className="card">
                        <h3 className="font-bold" style={{ marginBottom: '1rem' }}>Current Courses</h3>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <li style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span>Data Structures</span>
                                <span className="text-muted">CS301</span>
                            </li>
                            <li style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span>DBMS</span>
                                <span className="text-muted">CS304</span>
                            </li>
                            <li style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span>Linear Algebra</span>
                                <span className="text-muted">MA201</span>
                            </li>
                        </ul>
                    </div>

                </div>

            </div>
        </div>
    );
}

function ActivityItem({ text, time }) {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'hsl(var(--primary))' }}></div>
            <div style={{ flex: 1 }}>
                <p style={{ fontSize: '0.95rem' }}>{text}</p>
                <span className="text-muted" style={{ fontSize: '0.8rem' }}>{time}</span>
            </div>
        </div>
    )
}
