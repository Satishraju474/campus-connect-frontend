import React from 'react';
import { FileText, Download, Filter, Search, Folder } from 'lucide-react';

export default function Resources() {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Header and Filter Bar */}
            <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}>
                    <div style={{ position: 'relative', maxWidth: '400px', flex: 1 }}>
                        <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'hsl(var(--text-muted))' }} />
                        <input
                            type="text"
                            placeholder="Search resources..."
                            style={{
                                width: '100%',
                                padding: '0.625rem 1rem 0.625rem 2.5rem',
                                borderRadius: '0.5rem',
                                border: '1px solid hsl(var(--border))',
                                outline: 'none'
                            }}
                        />
                    </div>
                    <button className="btn" style={{ border: '1px solid hsl(var(--border))' }}>
                        <Filter size={18} /> Filters
                    </button>
                </div>
                <button className="btn btn-primary">Upload Resource</button>
            </div>

            {/* Recent Folders */}
            <h2 className="text-xl font-bold">Study Material</h2>
            <div className="grid-3" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))' }}>
                {['Computer Science', 'Mathematics', 'Physics', 'Literature', 'Economics', 'Engineering'].map(subject => (
                    <div key={subject} className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', cursor: 'pointer' }}>
                        <Folder size={48} fill="hsl(var(--primary)/0.2)" color="hsl(var(--primary))" />
                        <div className="font-bold">{subject}</div>
                        <div className="text-muted" style={{ fontSize: '0.8rem' }}>14 files</div>
                    </div>
                ))}
            </div>

            {/* File List */}
            <h2 className="text-xl font-bold">Recent Uploads</h2>
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead style={{ background: 'hsl(var(--bg-body))', borderBottom: '1px solid hsl(var(--border))' }}>
                        <tr>
                            <th style={{ padding: '1rem', fontWeight: 600 }}>Name</th>
                            <th style={{ padding: '1rem', fontWeight: 600 }}>Department</th>
                            <th style={{ padding: '1rem', fontWeight: 600 }}>Uploaded By</th>
                            <th style={{ padding: '1rem', fontWeight: 600 }}>Date</th>
                            <th style={{ padding: '1rem', fontWeight: 600 }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <ResourceRow
                            name="Data Structures Notes.pdf"
                            dept="Computer Science"
                            user="John Smith"
                            date="Oct 24, 2024"
                            size="2.4 MB"
                        />
                        <ResourceRow
                            name="Calculus III Assignment.docx"
                            dept="Mathematics"
                            user="Jane Doe"
                            date="Oct 23, 2024"
                            size="156 KB"
                        />
                        <ResourceRow
                            name="Physics Lab Manual v2.pdf"
                            dept="Physics"
                            user="Lab Admin"
                            date="Oct 20, 2024"
                            size="5.1 MB"
                        />
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function ResourceRow({ name, dept, user, date, size }) {
    return (
        <tr style={{ borderBottom: '1px solid hsl(var(--border))' }}>
            <td style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <FileText size={20} color="hsl(var(--secondary))" />
                <div>
                    <div style={{ fontWeight: 500 }}>{name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))' }}>{size}</div>
                </div>
            </td>
            <td style={{ padding: '1rem' }}>
                <span style={{ fontSize: '0.8rem', background: 'hsl(var(--bg-body))', border: '1px solid hsl(var(--border))', padding: '0.25rem 0.5rem', borderRadius: '1rem' }}>
                    {dept}
                </span>
            </td>
            <td style={{ padding: '1rem', color: 'hsl(var(--text-muted))' }}>{user}</td>
            <td style={{ padding: '1rem', color: 'hsl(var(--text-muted))' }}>{date}</td>
            <td style={{ padding: '1rem' }}>
                <button className="btn-icon">
                    <Download size={18} />
                </button>
            </td>
        </tr>
    )
}
