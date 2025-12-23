import React, { useState } from 'react';
import { MessageSquare, Users, TrendingUp, Clock, Plus, Tag } from 'lucide-react';

// Mock icons to avoid undefined errors if lucide doesn't export them all direct
// Using Lucide generic icons
const Book = ({ size }) => <MessageSquare size={size} />;
const MessageCircle = ({ size }) => <MessageSquare size={size} />;
const Briefcase = ({ size }) => <MessageSquare size={size} />;

const CATEGORIES = [
    { id: 'all', name: 'All Discussions', icon: MessageSquare },
    { id: 'academic', name: 'Academic', icon: Book },
    { id: 'clubs', name: 'Clubs & Societies', icon: Users },
    { id: 'general', name: 'General Chat', icon: MessageCircle },
    { id: 'career', name: 'Career & Internships', icon: Briefcase },
];


export default function Forums() {
    const [activeCategory, setActiveCategory] = useState('all');

    return (
        <div className="grid-3" style={{ gridTemplateColumns: '250px 1fr' }}>

            {/* Sidebar Categories */}
            <div className="card" style={{ height: 'fit-content' }}>
                <button className="btn btn-primary" style={{ width: '100%', marginBottom: '1.5rem', justifyContent: 'center' }}>
                    <Plus size={18} /> New Discussion
                </button>

                <h3 className="font-bold text-muted" style={{ fontSize: '0.875rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Categories</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                padding: '0.75rem',
                                borderRadius: 'var(--radius)',
                                backgroundColor: activeCategory === cat.id ? 'hsl(var(--primary)/0.1)' : 'transparent',
                                color: activeCategory === cat.id ? 'hsl(var(--primary))' : 'hsl(var(--text-muted))',
                                textAlign: 'left',
                                transition: 'all 0.2s',
                                fontWeight: activeCategory === cat.id ? 600 : 400
                            }}
                        >
                            <cat.icon size={18} />
                            <span>{cat.name}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Main Discussion List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h2 className="text-xl font-bold">Recent Discussions</h2>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn" style={{ background: 'hsl(var(--bg-card))', border: '1px solid hsl(var(--border))', fontSize: '0.875rem' }}>Latest</button>
                        <button className="btn" style={{ background: 'transparent', color: 'hsl(var(--text-muted))', fontSize: '0.875rem' }}>Top</button>
                    </div>
                </div>

                <ForumItem
                    title="Best electives for 3rd year CS students?"
                    author="Alex Chen"
                    category="Academic"
                    replies={24}
                    views={156}
                    time="2 hours ago"
                    tags={['CS', 'Electives']}
                />
                <ForumItem
                    title="Looking for team members for HackMIT 2024"
                    author="Sarah Smith"
                    category="Clubs"
                    replies={12}
                    views={89}
                    time="4 hours ago"
                    tags={['Hackathon', 'Team']}
                />
                <ForumItem
                    title="Lost ID card near the library"
                    author="John Doe"
                    category="General"
                    replies={5}
                    views={45}
                    time="Yesterday"
                    tags={['Lost & Found']}
                />
                <ForumItem
                    title="Internship opportunities at Google - Prep guide"
                    author="Senior Dev"
                    category="Career"
                    replies={156}
                    views={2500}
                    time="2 days ago"
                    tags={['Career', 'Internship']}
                    isHot
                />
            </div>
        </div>
    );
}

function ForumItem({ title, author, category, replies, views, time, tags, isHot }) {
    return (
        <div className="card" style={{ cursor: 'pointer' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'hsl(var(--secondary))', background: 'hsl(var(--secondary)/0.1)', padding: '0.1rem 0.5rem', borderRadius: '1rem' }}>
                            {category}
                        </span>
                        <span className="text-muted" style={{ fontSize: '0.8rem' }}>Posted by {author} • {time}</span>
                    </div>
                    <h3 className="font-bold" style={{ fontSize: '1.1rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        {title}
                        {isHot && <span style={{ fontSize: '0.7rem', background: '#fee2e2', color: '#dc2626', padding: '1px 6px', borderRadius: '3px', textTransform: 'uppercase' }}>HOT</span>}
                    </h3>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        {tags && tags.map(tag => (
                            <span key={tag} style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', color: 'hsl(var(--text-muted))', fontSize: '0.8rem' }}>
                                <Tag size={12} /> {tag}
                            </span>
                        ))}
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginLeft: '1rem' }}>
                    <div style={{ textAlign: 'center' }}>
                        <div className="font-bold" style={{ color: 'hsl(var(--primary))' }}>{replies}</div>
                        <div className="text-muted" style={{ fontSize: '0.75rem' }}>Replies</div>
                    </div>
                    <div style={{ textAlign: 'center', minWidth: '3rem' }}>
                        <div className="font-bold" style={{ color: 'hsl(var(--text-muted))' }}>{views}</div>
                        <div className="text-muted" style={{ fontSize: '0.75rem' }}>Views</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
