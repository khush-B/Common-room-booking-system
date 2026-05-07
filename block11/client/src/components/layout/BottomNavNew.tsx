import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');

  const tabs = [
    { path: '/home', icon: 'home', label: 'Home' },
    { path: '/bookings', icon: 'event_available', label: 'Bookings' },
    { path: '/profile', icon: 'logout', label: 'Logout' },
  ];

  const handleClick = (path: string) => {
    if (path === '/profile') {
      logout();
      navigate('/login');
    } else {
      navigate(path);
    }
  };

  return (
    <nav
      className="fixed bottom-0 left-0 w-full z-50 border-t backdrop-blur-md"
      style={{ backgroundColor: 'rgba(250,247,242,0.95)', borderColor: 'rgba(196,200,185,0.3)' }}
    >
      <div className="max-w-6xl mx-auto flex justify-center items-center gap-2 px-6 py-3">
        {tabs.map(tab => {
          const active = tab.path !== '/profile' && isActive(tab.path);
          return (
            <button
              key={tab.path}
              onClick={() => handleClick(tab.path)}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl transition-all"
              style={{
                backgroundColor: active ? 'rgba(10,75,75,0.08)' : 'transparent',
                color: active ? '#0A4B4B' : '#58605d',
              }}
            >
              <span
                className="material-symbols-outlined text-xl"
                style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {tab.icon}
              </span>
              <span className="text-sm font-semibold">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
