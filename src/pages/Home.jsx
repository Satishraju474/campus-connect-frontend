import React from 'react';
import { MessageSquare, Heart, Share2, MoreHorizontal, Calendar, ArrowRight } from 'lucide-react';

export default function Home() {
    return (
        <div className="grid-3" style={{ gridTemplateColumns: '1fr 1fr 300px' }}>
            {/* Main Feed */}
            <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                {/* Create Post Widget */}
                <div className="card" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', background: 'hsl(var(--primary))', flexShrink: 0 }}></div>
                    <input
                        type="text"
                        placeholder="Share something with the campus..."
                        style={{
                            flex: 1,
                            padding: '0.75rem 1rem',
                            borderRadius: '2rem',
                            border: '1px solid hsl(var(--border))',
                            background: 'hsl(var(--bg-body))',
                            outline: 'none'
                        }}
                    />
                    <button className="btn btn-primary">Post</button>
                </div>

                {/* Feed Posts */}
                <PostCard
                    author="Student Council"
                    time="2 hours ago"
                    content="🎉 Campus Fest 2024 is finally here! Join us at the Main Auditorium this Friday for an evening of music, dance, and fun. Don't miss out!"
                    tags={['#CampusFest', '#Events']}
                    likes={124}
                    comments={45}
                />
                <PostCard
                    author="Dr. Sarah Johnson"
                    role="Faculty"
                    time="5 hours ago"
                    content="Reminder: The deadline for the Advanced AI Workshop registration is tomorrow. Please submit your forms at the Department Office."
                    likes={89}
                    comments={12}
                />
                <PostCard
                    author="Coding Club"
                    time="1 day ago"
                    content="🚀 Hackathon Alert! We are hosting a 24-hour hackathon next weekend. Teams of 4 allowed. Great prizes to be won!"
                    image="https://images.unsplash.com/photo-1504384308090-c54be3855833?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                    likes={256}
                    comments={78}
                />
            </div>

            {/* Right Sidebar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                {/* Upcoming Events */}
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h3 className="font-bold">Upcoming Events</h3>
                        <button className="text-muted" style={{ fontSize: '0.875rem' }}>View All</button>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <EventItem title="Tech Talk: Future of AI" date="Tomorrow, 10:00 AM" location="Hall A" />
                        <EventItem title="Basketball Finals" date="Sat, 4:00 PM" location="Sports Complex" />
                        <EventItem title="Career Fair" date="Mon, 9:00 AM" location="Main Block" />
                    </div>
                </div>

                {/* Suggested Groups */}
                <div className="card">
                    <h3 className="font-bold" style={{ marginBottom: '1rem' }}>Suggested Groups</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <GroupItem name="Photography Club" members="1.2k members" />
                        <GroupItem name="Robotics Team" members="850 members" />
                        <GroupItem name="Debate Society" members="400 members" />
                    </div>
                </div>

            </div>
        </div>
    );
}

function PostCard({ author, role, time, content, image, tags, likes, comments }) {
    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', background: 'hsl(var(--secondary))' }}></div>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span className="font-bold">{author}</span>
                            {role && <span style={{ fontSize: '0.75rem', padding: '0.1rem 0.5rem', background: 'hsl(var(--primary)/0.1)', color: 'hsl(var(--primary))', borderRadius: '1rem' }}>{role}</span>}
                        </div>
                        <div className="text-muted" style={{ fontSize: '0.875rem' }}>{time}</div>
                    </div>
                </div>
                <button className="btn-icon">
                    <MoreHorizontal size={20} />
                </button>
            </div>

            <p style={{ marginBottom: '1rem', lineHeight: '1.6' }}>{content}</p>

            {image && (
                <div style={{ marginBottom: '1rem', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
                    <img src={image} alt="Post content" style={{ width: '100%', height: 'auto', display: 'block' }} />
                </div>
            )}

            {tags && (
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                    {tags.map(tag => (
                        <span key={tag} style={{ color: 'hsl(var(--primary))', fontSize: '0.9rem' }}>{tag}</span>
                    ))}
                </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', paddingTop: '1rem', borderTop: '1px solid hsl(var(--border))' }}>
                <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'hsl(var(--text-muted))' }}>
                    <Heart size={20} /> <span>{likes}</span>
                </button>
                <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'hsl(var(--text-muted))' }}>
                    <MessageSquare size={20} /> <span>{comments}</span>
                </button>
                <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'hsl(var(--text-muted))', marginLeft: 'auto' }}>
                    <Share2 size={20} /> <span>Share</span>
                </button>
            </div>
        </div>
    );
}

function EventItem({ title, date, location }) {
    return (
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'start' }}>
            <div style={{
                width: '3rem', height: '3rem',
                borderRadius: '0.5rem',
                background: 'hsl(var(--primary)/0.1)',
                color: 'hsl(var(--primary))',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }}>
                <Calendar size={18} />
            </div>
            <div>
                <h4 className="font-bold" style={{ fontSize: '0.95rem' }}>{title}</h4>
                <div className="text-muted" style={{ fontSize: '0.85rem' }}>{date}</div>
                <div className="text-muted" style={{ fontSize: '0.85rem' }}>📍 {location}</div>
            </div>
        </div>
    )
}

function GroupItem({ name, members }) {
    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '0.5rem', background: 'hsl(var(--border))' }}></div>
                <div>
                    <div className="font-bold" style={{ fontSize: '0.95rem' }}>{name}</div>
                    <div className="text-muted" style={{ fontSize: '0.85rem' }}>{members}</div>
                </div>
            </div>
            <button className="btn-icon"><ArrowRight size={16} /></button>
        </div>
    )
}
