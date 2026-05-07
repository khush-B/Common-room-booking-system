import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

interface TopAppBarProps {
  title: string;
  showBack?: boolean;
}

export default function TopAppBar({ title, showBack = true }: TopAppBarProps) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const initial = user?.full_name?.charAt(0)?.toUpperCase() || 'U';

  return (
    <header className="sticky top-0 z-50 border-b" style={{ backgroundColor: '#FAF7F2', borderColor: 'rgba(196,200,185,0.3)' }}>
      <div className="max-w-6xl mx-auto flex justify-between items-center px-8 py-4">
        <div className="flex items-center gap-4">
          {showBack && (
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 flex items-center justify-center rounded-full transition-colors hover:bg-black/5"
            >
              <span className="material-symbols-outlined" style={{ color: '#0A4B4B' }}>arrow_back</span>
            </button>
          )}
          <h1 className="text-xl font-bold tracking-tight" style={{ color: '#0A4B4B' }}>{title}</h1>
        </div>
        <div className="w-10 h-10 rounded-full flex items-center justify-center border-2" style={{ backgroundColor: '#e5e2dd', borderColor: '#d9e1de' }}>
          <span className="font-bold text-sm" style={{ color: '#0A4B4B' }}>{initial}</span>
        </div>
      </div>
    </header>
  );
}
