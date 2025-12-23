import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, MessageSquare, BookOpen, Calendar, User, Bell, Search, GraduationCap } from 'lucide-react';

export default function Layout() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <aside style={{
        width: 'var(--sidebar-width)',
        backgroundColor: 'hsl(var(--bg-card))',
        borderRight: '1px solid hsl(var(--border))',
        position: 'fixed',
        height: '100vh',
        zIndex: 50,
        display: 'flex',
        flexDirection: 'column'
      }}>
        <div style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', borderBottom: '1px solid hsl(var(--border))' }}>
          <div style={{ background: 'hsl(var(--primary))', padding: '0.5rem', borderRadius: '0.5rem', display: 'flex' }}>
             <GraduationCap size={24} color="white" />
          </div>
          <h1 className="text-xl font-bold" style={{ color: 'hsl(var(--primary))'}}>Campus Connect</h1>
        </div>

        <nav style={{ flex: 1, padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <NavItem to="/" icon={<LayoutDashboard size={20} />} label="News Feed" />
          <NavItem to="/forums" icon={<MessageSquare size={20} />} label="Forums" />
          <NavItem to="/resources" icon={<BookOpen size={20} />} label="Resources" />
          <NavItem to="/calendar" icon={<Calendar size={20} />} label="Events" />
        </nav>

        <div style={{ padding: '1rem', borderTop: '1px solid hsl(var(--border))' }}>
          <NavItem to="/profile" icon={<User size={20} />} label="My Profile" />
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div style={{ 
        flex: 1, 
        marginLeft: 'var(--sidebar-width)', 
        display: 'flex', 
        flexDirection: 'column' 
      }}>
        {/* Header */}
        <header style={{
          height: 'var(--header-height)',
          backgroundColor: 'hsl(var(--bg-card))',
          borderBottom: '1px solid hsl(var(--border))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 2rem',
          position: 'sticky',
          top: 0,
          zIndex: 40
        }}>
           <div style={{ position: 'relative', width: '300px' }}>
             <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'hsl(var(--text-muted))' }} />
             <input 
               type="text" 
               placeholder="Search campus..." 
               style={{
                 width: '100%',
                 padding: '0.625rem 1rem 0.625rem 2.5rem',
                 borderRadius: '2rem',
                 border: '1px solid hsl(var(--border))',
                 background: 'hsl(var(--bg-body))',
                 outline: 'none',
                 fontSize: '0.875rem'
               }}
             />
           </div>

           <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
             <button className="btn-icon">
               <Bell size={20} />
             </button>
             <div style={{ width: '2rem', height: '2rem', borderRadius: '50%', background: 'hsl(var(--primary))', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
               JS
             </div>
           </div>
        </header>

        {/* Page Content */}
        <main style={{ padding: '2rem', flex: 1 }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function NavItem({ to, icon, label }) {
  return (
    <NavLink 
      to={to} 
      style={({ isActive }) => ({
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.75rem 1rem',
        borderRadius: 'var(--radius)',
        color: isActive ? 'hsl(var(--primary))' : 'hsl(var(--text-muted))',
        backgroundColor: isActive ? 'hsl(var(--primary) / 0.1)' : 'transparent',
        fontWeight: isActive ? 600 : 500,
        transition: 'all 0.2s'
      })}
    >
      {icon}
      <span>{label}</span>
    </NavLink>
  );
}
