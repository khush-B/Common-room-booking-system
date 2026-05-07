import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');

  const navStyle: React.CSSProperties = {
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    background: 'white',
    borderTop: '1px solid #eee',
    display: 'flex',
    justifyContent: 'space-around',
    padding: '8px 0',
    boxShadow: '0 -2px 10px rgba(0,0,0,0.05)',
    zIndex: 1000,
  };

  const btnStyle = (active: boolean): React.CSSProperties => ({
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 2,
    color: active ? '#0d5f5f' : '#888',
    fontSize: 22,
    padding: '4px 16px',
  });

  return (
    <nav style={navStyle}>
      <button style={btnStyle(isActive('/home'))} onClick={() => navigate('/home')}>
        <span>🏠</span>
        <span style={{ fontSize: 11, fontWeight: isActive('/home') ? 700 : 400 }}>Home</span>
      </button>
      <button style={btnStyle(isActive('/bookings'))} onClick={() => navigate('/bookings')}>
        <span>📅</span>
        <span style={{ fontSize: 11, fontWeight: isActive('/bookings') ? 700 : 400 }}>Bookings</span>
      </button>
      <button style={btnStyle(false)} onClick={handleLogout}>
        <span>🚪</span>
        <span style={{ fontSize: 11 }}>Logout</span>
      </button>
    </nav>
  );
}
